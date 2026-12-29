const sizes = { team: [1748, 1311], talk: [1748, 1536], advice: [1718, 1536], desk: [1748, 1453], call: [1748, 1090], plan: [980, 735] };
export type PhotoName = keyof typeof sizes;

/** A picture and its smaller phone version. These are illustrations: not our office, our staff or places we own. */
export function Photo({ name, alt, className, first }: { name: PhotoName; alt: string; className?: string; first?: boolean }) {
  const size = sizes[name];
  return (
    <picture className="contents [&>source]:hidden">
      <source media="(max-width: 40rem)" srcSet={`/images/${name}-phone.webp`} />
      <img src={`/images/${name}.webp`} alt={alt} width={size[0]} height={size[1]} className={className} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
    </picture>
  );
}
