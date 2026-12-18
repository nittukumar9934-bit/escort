import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { STUDIO_MEDIA_ASSETS } from '../data/showcaseCatalog';

const LEGACY_IMAGE_FALLBACKS: Record<string, string> = {
  // Static /assets/showcase/*.jpg string paths (resolve to Vite-bundled hashed assets)
  '/assets/showcase/showcase_hero.jpg': STUDIO_MEDIA_ASSETS.heroRunway,
  '/assets/showcase/showcase_backstage.jpg': STUDIO_MEDIA_ASSETS.backstageBlog,
  '/assets/showcase/model_mumbai_tara.jpg': STUDIO_MEDIA_ASSETS.mumbaiPortrait,
  '/assets/showcase/model_delhi_aarohi.jpg': STUDIO_MEDIA_ASSETS.delhiPortrait,
  '/assets/showcase/model_bengaluru_diya.jpg': STUDIO_MEDIA_ASSETS.bengaluruPortrait,
  '/assets/showcase/model_kolkata_ishani.jpg': STUDIO_MEDIA_ASSETS.kolkataPortrait,
  '/assets/showcase/model_noida_aanya.jpg': STUDIO_MEDIA_ASSETS.noidaCasualPortrait,
  '/assets/showcase/model_noida_dipti.jpg': STUDIO_MEDIA_ASSETS.noidaMirrorPortrait,
  '/assets/showcase/model_hyderabad_niharika.jpg': STUDIO_MEDIA_ASSETS.hyderabadSareePortrait,
  '/assets/showcase/model_gurgaon_myra.jpg': STUDIO_MEDIA_ASSETS.gurgaonClosePortrait,
  '/assets/showcase/model_gujarat_zoya.jpg': STUDIO_MEDIA_ASSETS.gujaratSunsetPortrait,
  '/assets/showcase/model_mumbai_rhea.jpg': STUDIO_MEDIA_ASSETS.mumbaiEveningPortrait,
  '/assets/showcase/model_bengaluru_sanaaya.jpg': STUDIO_MEDIA_ASSETS.bengaluruOutdoorPortrait,
  '/assets/showcase/model_delhi_kiara.jpg': STUDIO_MEDIA_ASSETS.delhiCafePortrait,
  '/assets/showcase/model_gurgaon_naina.jpg': STUDIO_MEDIA_ASSETS.gurgaonBrickPortrait,

  // Legacy /src/assets/images paths (including .jfif snapshot files)
  '/src/assets/images/hero_editorial_runway_1797577466787.jpg': STUDIO_MEDIA_ASSETS.heroRunway,
  '/src/assets/images/model_editorial_mumbai_1797577464446.jpg': STUDIO_MEDIA_ASSETS.mumbaiPortrait,
  '/src/assets/images/model_runway_delhi_1797577464400.jpg': STUDIO_MEDIA_ASSETS.delhiPortrait,
  '/src/assets/images/model_commercial_bengaluru_1797577464903.jpg': STUDIO_MEDIA_ASSETS.bengaluruPortrait,
  '/src/assets/images/model_couture_kolkata_1797577466917.jpg': STUDIO_MEDIA_ASSETS.kolkataPortrait,
  '/src/assets/images/blog_backstage_studio_1797577466428.jpg': STUDIO_MEDIA_ASSETS.backstageBlog,
  '/src/assets/images/blog_backstage_studio_1797577466428.jfif': STUDIO_MEDIA_ASSETS.backstageBlog,

  // Legacy /assets/aistudio/*.jfif paths that may be cached in Firestore
  '/assets/aistudio/hero_editorial_runway_1797577466787.jpg_73db8591.jfif': STUDIO_MEDIA_ASSETS.heroRunway,
  '/assets/aistudio/model_editorial_mumbai_1797577464446.jpg_737e9e02.jfif': STUDIO_MEDIA_ASSETS.mumbaiPortrait,
  '/assets/aistudio/model_runway_delhi_1797577464400.jpg_0effbc67.jfif': STUDIO_MEDIA_ASSETS.delhiPortrait,
  '/assets/aistudio/model_commercial_bengaluru_1797577464903.jpg_7c1e8bc8.jfif': STUDIO_MEDIA_ASSETS.bengaluruPortrait,
  '/assets/aistudio/model_couture_kolkata_1797577466917.jpg_4addc784.jfif': STUDIO_MEDIA_ASSETS.kolkataPortrait,
  '/assets/aistudio/blog_backstage_studio_1797577466428_d841ae6d.jfif': STUDIO_MEDIA_ASSETS.backstageBlog,
  '/assets/aistudio/__Actress_Without_Makeup_______b48df6ac.jfif': STUDIO_MEDIA_ASSETS.noidaCasualPortrait,
  '/assets/aistudio/Maanasa_Choudhury_a5b850d4.jfif': STUDIO_MEDIA_ASSETS.noidaMirrorPortrait,
  '/assets/aistudio/download__14__44d3afdf.jfif': STUDIO_MEDIA_ASSETS.hyderabadSareePortrait,
  '/assets/aistudio/download__13__f8b3e723.jfif': STUDIO_MEDIA_ASSETS.gurgaonClosePortrait,
  '/assets/aistudio/download__12__15177c56.jfif': STUDIO_MEDIA_ASSETS.gujaratSunsetPortrait,
  '/assets/aistudio/download__11__a5972c62.jfif': STUDIO_MEDIA_ASSETS.mumbaiEveningPortrait,
  '/assets/aistudio/download__4__17b9ff86.jfif': STUDIO_MEDIA_ASSETS.bengaluruOutdoorPortrait,
  '/assets/aistudio/download__3__95ec47e6.jfif': STUDIO_MEDIA_ASSETS.delhiCafePortrait,
  '/assets/aistudio/download__2__a81e2592.jfif': STUDIO_MEDIA_ASSETS.gurgaonBrickPortrait,
};

function resolveEditorialSrc(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (LEGACY_IMAGE_FALLBACKS[trimmed]) return LEGACY_IMAGE_FALLBACKS[trimmed];
  try {
    const pathname = new URL(trimmed).pathname;
    if (LEGACY_IMAGE_FALLBACKS[pathname]) return LEGACY_IMAGE_FALLBACKS[pathname];
  } catch {
    // Not an absolute URL; leave as-is
  }
  return trimmed;
}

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
  const resolvedSrc = resolveEditorialSrc(src);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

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
      key={resolvedSrc}
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
