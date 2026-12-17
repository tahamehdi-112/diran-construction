import {useState} from 'react';
import {Building2} from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function SmartImage({
  src,
  alt,
  className = '',
  priority = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#172B45] via-[#164F91] to-[#2879C8] text-white/90 p-6 text-center ${className}`}
      >
        <Building2 className="w-10 h-10 mb-3 text-[#75B9ED]" strokeWidth={1.5} />
        <p className="text-sm font-medium max-w-xs leading-snug">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
