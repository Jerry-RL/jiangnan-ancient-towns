import type { CmsImage } from "@/lib/cms/types";
import { SafeImage } from "@/components/SafeImage";
import { IMAGES } from "@/lib/images";

type RichContentProps = {
  paragraphs: string[];
  images?: CmsImage[];
  sourceUrl?: string;
  sourceLabel?: string;
};

export const RichContent = ({
  paragraphs,
  images = [],
  sourceUrl,
  sourceLabel = "维基百科",
}: RichContentProps) => {
  if (paragraphs.length === 0 && images.length === 0) return null;

  return (
    <div className="space-y-8">
      {paragraphs.length > 0 && (
        <div className="space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-loose text-theme-muted">
              {p}
            </p>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {images.map((img) => (
            <figure
              key={img.src}
              className="overflow-hidden rounded-sm border border-theme-border bg-theme-card"
            >
              <div className="relative aspect-[4/3]">
                <SafeImage
                  src={img.src}
                  fallback={IMAGES.placeholder}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              {(img.caption || img.alt) && (
                <figcaption className="p-3 text-xs leading-relaxed text-theme-muted">
                  {img.caption ?? img.alt}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {sourceUrl && (
        <p className="text-xs tracking-widest text-theme-muted">
          图文来源：
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-theme-celadon hover:underline"
          >
            {sourceLabel}
          </a>
        </p>
      )}
    </div>
  );
};
