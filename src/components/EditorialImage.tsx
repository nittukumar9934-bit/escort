import { useState } from 'react';
import { Camera } from 'lucide-react';
import { STUDIO_MEDIA_ASSETS } from '../data/showcaseCatalog';

const LEGACY_IMAGE_FALLBACKS: Record<string, string> = {
  '/src/assets/images/hero_editorial_runway_1797577466787.jpg': STUDIO_MEDIA_ASSETS.heroRunway,
  '/src/assets/images/model_editorial_mumbai_1797577464446.jpg': STUDIO_MEDIA_ASSETS.mumbaiPortrait,
  '/src/assets/images/model_runway_delhi_1797577464400.jpg': STUDIO_MEDIA_ASSETS.delhiPortrait,
  '/src/assets/images/model_commercial_bengaluru_1797577464903.jpg': STUDIO_MEDIA_ASSETS.bengaluruPortrait,
  '/src/assets/images/model_couture_kolkata_1797577466917.jpg': STUDIO_MEDIA_ASSETS.kolkataPortrait,
  '/src/assets/images/blog_backstage_studio_1797577466428.jpg': STUDIO_MEDIA_ASSETS.backstageBlog,
};

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle = 'Kavya Atelier',
  className = 'w-full h-full object-cover object-top',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = LEGACY_IMAGE_FALLBACKS[src] || src;

  if (!resolvedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#FCE8F0] flex flex-col items-center justify-center p-6 text-center select-none"
      >
        <Camera className="w-6 h-6 text-[#D8005F] mb-3" strokeWidth={1.5} />
        <span className="font-editorial text-xl text-[#3D2632] tracking-tight">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
