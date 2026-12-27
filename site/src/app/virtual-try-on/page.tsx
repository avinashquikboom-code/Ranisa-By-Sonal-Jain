"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  Camera,
  Upload,
  Sparkles,
  Download,
  Info,
  Loader2,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import type { OutfitSize, TryOnResponse } from "@/types";
import { virtualTryOnService } from "@/services/api";
import { cn, formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function VirtualTryOnPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const [selectedOutfitId, setSelectedOutfitId] = useState(PRODUCTS[0].id);
  const [selectedSize, setSelectedSize] = useState<OutfitSize>("M");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TryOnResponse | null>(null);

  const selectedOutfit =
    PRODUCTS.find((p) => p.id === selectedOutfitId) ?? PRODUCTS[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoUrl(reader.result);
        setResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraActive(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setCameraError(
        "Your browser does not support camera capture. Please upload a photograph instead."
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => undefined);
        }
      }, 60);
    } catch {
      setCameraError(
        "Camera permission was denied or no camera is available. You can upload a photo directly."
      );
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhotoUrl(canvas.toDataURL("image/jpeg", 0.9));
    setResult(null);
    stopCamera();
  };

  const handleTryOutfit = async () => {
    if (!photoUrl) return;
    setLoading(true);
    setResult(null);
    const response = await virtualTryOnService.generatePreview({
      userImageDataUrl: photoUrl,
      outfitId: selectedOutfitId,
      size: selectedSize,
    });
    setResult(response);
    setLoading(false);
  };

  const handleDownload = () => {
    const href = result?.resultImageUrl ?? photoUrl;
    if (!href) return;
    const a = document.createElement("a");
    a.href = href;
    a.download = `ranisa-tryon-${selectedOutfit.slug}.jpg`;
    a.click();
  };

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Virtual Try-On Studio"
          subtitle="Preview our curated designer silhouettes with your photo. Currently running in honest preview mode until a live AI provider is connected."
        />

        {/* Transparent Preview Notice */}
        <div className="max-w-4xl mx-auto mb-8 p-4 rounded-2xl bg-[#F3EAD3]/80 border border-[#B18B35]/40 flex items-start gap-3 text-xs sm:text-sm text-[#064442]">
          <Info className="h-5 w-5 text-[#B18B35] shrink-0 mt-0.5" />
          <p>
            <strong>Preview Mode:</strong> No external AI garment-draping API is
            connected yet. Your uploaded or captured photo stays private inside
            your browser and is never overlaid with fake graphics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Step 1: Upload / Camera */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E7DFCF] p-6 shadow-xs space-y-5">
            <h2 className="font-display text-xl font-semibold text-[#064442]">
              1. Add Your Photograph
            </h2>

            <div className="relative aspect-[3/4] rounded-2xl border-2 border-dashed border-[#E7DFCF] bg-[#FBF8F0] overflow-hidden flex items-center justify-center">
              {cameraActive ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 inset-x-0 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="h-10 px-6 rounded-full bg-[#064442] text-white text-xs font-medium shadow-md cursor-pointer"
                    >
                      Capture Photo
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="h-10 px-4 rounded-full bg-white text-[#064442] text-xs font-medium shadow-md cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : photoUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoUrl}
                    alt="Uploaded preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoUrl(null);
                      setResult(null);
                    }}
                    aria-label="Remove photo"
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 text-[#064442] flex items-center justify-center cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <div className="text-center p-6">
                  <Upload className="h-10 w-10 text-[#B18B35] mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#064442]">
                    Upload a full-length photo
                  </p>
                  <p className="text-xs text-[#6D716B] mt-1">
                    JPG or PNG in good natural lighting works best
                  </p>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="h-11 rounded-full bg-[#064442] text-white text-xs sm:text-sm font-medium hover:bg-[#0C5753] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                Upload Photo
              </button>
              <button
                type="button"
                onClick={startCamera}
                className="h-11 rounded-full border border-[#064442] text-[#064442] text-xs sm:text-sm font-medium hover:bg-[#F3EAD3]/70 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Camera className="h-4 w-4" />
                Open Camera
              </button>
            </div>

            {cameraError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                {cameraError}
              </p>
            )}
          </div>

          {/* Step 2: Select Outfit & Preview Result */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 shadow-xs">
              <h2 className="font-display text-xl font-semibold text-[#064442] mb-4">
                2. Select Designer Outfit &amp; Size
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedOutfitId(p.id);
                      setResult(null);
                    }}
                    className={cn(
                      "rounded-2xl overflow-hidden border-2 text-left transition-all cursor-pointer",
                      selectedOutfitId === p.id
                        ? "border-[#B18B35] shadow-md"
                        : "border-[#E7DFCF] hover:border-[#064442]/40"
                    )}
                  >
                    <div className="relative aspect-[3/4] bg-[#F5EFE0]">
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="180px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-2 bg-white">
                      <p className="text-xs font-semibold text-[#064442] truncate">
                        {p.name}
                      </p>
                      <p className="text-[11px] text-[#6D716B]">
                        {formatINR(p.pricePer3Days)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6D716B] mr-1">
                    Size:
                  </span>
                  {(["S", "M", "L", "XL"] as OutfitSize[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={cn(
                        "w-10 h-9 rounded-lg text-xs font-semibold border cursor-pointer",
                        selectedSize === sz
                          ? "bg-[#064442] text-white border-[#064442]"
                          : "bg-[#FBF8F0] text-[#172D2B] border-[#E7DFCF]"
                      )}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={!photoUrl || loading}
                  onClick={handleTryOutfit}
                  className="h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking Studio...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-[#D4B86A]" />
                      Try Outfit
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Comparison / Preview Area */}
            <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold text-[#064442]">
                  3. Before &amp; Outfit Comparison
                </h2>
                {photoUrl && (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#064442] hover:text-[#B18B35] cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download Preview
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E7DFCF] bg-[#FBF8F0] aspect-[3/4] overflow-hidden relative flex items-center justify-center">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl}
                      alt="Your original photo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-[#6D716B] px-4 text-center">
                      Your uploaded photo appears here
                    </span>
                  )}
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-semibold uppercase tracking-wider text-[#064442]">
                    Before
                  </span>
                </div>

                <div className="rounded-2xl border border-[#E7DFCF] bg-[#FBF8F0] aspect-[3/4] overflow-hidden relative flex flex-col items-center justify-center p-5 text-center">
                  {result?.resultImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={result.resultImageUrl}
                      alt="AI try-on result"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <Sparkles className="h-8 w-8 text-[#B18B35] mb-3" />
                      <p className="font-display text-lg font-semibold text-[#064442]">
                        {result
                          ? "Preview Mode Active"
                          : "AI Try-On Output Ready"}
                      </p>
                      <p className="mt-2 text-xs text-[#6D716B] leading-relaxed">
                        {result
                          ? result.message
                          : "Upload your photo and tap Try Outfit to send a request through our provider interface."}
                      </p>
                    </>
                  )}
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#064442] text-[10px] font-semibold uppercase tracking-wider text-[#D4B86A]">
                    Selected: {selectedOutfit.name} ({selectedSize})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
