import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { CollectionCatalog } from "@/components/collections/CollectionCatalog";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();

  const matching = PRODUCTS.filter((p) => p.collectionSlug === slug);

  return (
    <div className="bg-[#FBF8F0] min-h-screen">
      {/* Collection Banner */}
      <section className="relative bg-[#064442] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={collection.bannerImage}
            alt={collection.name}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 py-14 sm:py-16">
          <nav className="flex items-center gap-1.5 text-xs text-white/75 mb-4">
            <Link href="/" className="hover:text-[#D4B86A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/collections" className="hover:text-[#D4B86A]">
              Collections
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#D4B86A]">{collection.name}</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold">
            {collection.name}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
            {collection.description}
          </p>
        </div>
      </section>

      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 py-12 sm:py-16">
        <CollectionCatalog
          products={matching}
          fixedCollectionSlug={collection.slug}
        />
      </div>
    </div>
  );
}
