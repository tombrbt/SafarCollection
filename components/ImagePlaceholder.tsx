/**
 * Emplacement photo réutilisable.
 * Quand vous aurez les photos : remplacez ce composant par
 * <Image src="/photos/xxx.jpg" alt="..." width={...} height={...} />
 * (next/image) ou par une balise <img>.
 */
export default function ImagePlaceholder({
  label = "Photo à venir",
  ratio = "4 / 3",
  rounded = 8,
}: {
  label?: string;
  ratio?: string;
  rounded?: number;
}) {
  return (
    <div className="img-ph" style={{ aspectRatio: ratio, borderRadius: rounded }}>
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.4} aria-hidden>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M5 19l5-5 4 4 2-2 3 3" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
