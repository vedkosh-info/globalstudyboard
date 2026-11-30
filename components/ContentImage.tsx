import type { PhotoAsset } from '@/lib/photo-registry';

const LAYOUT = {
  contained: { classes: '', sizes: '(min-width: 928px) 896px, calc(100vw - 2rem)' },
  guide: { classes: 'xl:-mx-24 xl:w-[calc(100%+12rem)]', sizes: '(min-width: 1280px) 960px, (min-width: 800px) 768px, calc(100vw - 2rem)' },
  profile: { classes: 'xl:-mx-24 xl:w-[calc(100%+12rem)]', sizes: '(min-width: 1280px) 1088px, (min-width: 928px) 896px, calc(100vw - 2rem)' },
  section: { classes: 'max-w-6xl', sizes: '(min-width: 1184px) 1152px, calc(100vw - 2rem)' },
} as const;

interface Props {
  asset: PhotoAsset | null;
  layout?: keyof typeof LAYOUT;
  priority?: boolean;
  className?: string;
}

// Pre-encoded responsive files are served directly, with visible source credits.
export default function ContentImage({
  asset,
  layout = 'contained',
  priority = false,
  className = '',
}: Props) {
  if (!asset) return null;

  const { classes, sizes } = LAYOUT[layout];
  const { provenance: photo } = asset;

  return (
    <figure className={`m-0 ${classes} ${className}`.trim()}>
      <picture>
        <source type="image/avif" srcSet={`${asset.srcSm} ${asset.widthSm}w, ${asset.src} ${asset.width}w`} sizes={sizes} />
        <source type="image/webp" srcSet={`${asset.srcSmWebp} ${asset.widthSm}w, ${asset.srcWebp} ${asset.width}w`} sizes={sizes} />
        {/* Pre-encoded assets are served directly by the CDN. */}
        <img
          src={asset.srcWebp}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className="block h-auto w-full rounded-2xl border border-stone-200"
        />
      </picture>
      <figcaption className="mt-2 break-words text-xs leading-relaxed text-stone-600">
        <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest-700">{photo.subject}</a>
        {' · '}{photo.author}{' · '}
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest-700">
          {photo.license === 'CC0-1.0' ? 'CC0 1.0' : 'Public domain'}
        </a>
        {' · Cropped'}
      </figcaption>
    </figure>
  );
}
