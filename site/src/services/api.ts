import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import type {
  Collection,
  Product,
  TryOnRequest,
  TryOnResponse,
} from "@/types";

/**
 * API-ready service layer.
 * Uses local curated mock data during the initial frontend phase.
 * Replace the method implementations with real HTTP calls when the backend API is connected.
 */

export async function fetchCollections(): Promise<Collection[]> {
  return Promise.resolve(COLLECTIONS);
}

export async function fetchCollectionBySlug(
  slug: string
): Promise<Collection | undefined> {
  return Promise.resolve(COLLECTIONS.find((c) => c.slug === slug));
}

export async function fetchProducts(params?: {
  collectionSlug?: string;
  trendingOnly?: boolean;
  query?: string;
}): Promise<Product[]> {
  let list = [...PRODUCTS];
  if (params?.collectionSlug) {
    list = list.filter((p) => p.collectionSlug === params.collectionSlug);
  }
  if (params?.trendingOnly) {
    list = list.filter((p) => p.isTrending);
  }
  if (params?.query) {
    const q = params.query.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.occasion.some((o) => o.toLowerCase().includes(q)) ||
        p.fabric.toLowerCase().includes(q)
    );
  }
  return Promise.resolve(list);
}

export async function fetchProductBySlug(
  slug: string
): Promise<Product | undefined> {
  return Promise.resolve(PRODUCTS.find((p) => p.slug === slug));
}

/**
 * Virtual Try-On Provider Interface
 * No external AI try-on provider is connected yet, so this service transparently
 * reports preview mode rather than fabricating a fake overlaid image.
 */
export interface VirtualTryOnProvider {
  isConfigured(): boolean;
  generatePreview(request: TryOnRequest): Promise<TryOnResponse>;
}

class PreviewVirtualTryOnService implements VirtualTryOnProvider {
  isConfigured(): boolean {
    return Boolean(process.env.NEXT_PUBLIC_TRYON_API_URL);
  }

  async generatePreview(request: TryOnRequest): Promise<TryOnResponse> {
    await new Promise((resolve) => setTimeout(resolve, 900));

    if (!request.userImageDataUrl || !request.outfitId) {
      return {
        status: "error",
        providerConnected: false,
        message: "Please provide a photograph and select an outfit first.",
      };
    }

    return {
      status: "preview_mode",
      providerConnected: false,
      message:
        "AI Virtual Try-On is currently in preview mode. Connect a licensed virtual try-on provider API (via NEXT_PUBLIC_TRYON_API_URL) to generate live garment-draping results. Your photo stays locally in your browser and is not uploaded.",
    };
  }
}

export const virtualTryOnService: VirtualTryOnProvider =
  new PreviewVirtualTryOnService();
