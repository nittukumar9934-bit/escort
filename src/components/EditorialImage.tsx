import { useState } from 'react';
import { Camera } from 'lucide-react';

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
  className = 'w-full h-full object-cover',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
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
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
