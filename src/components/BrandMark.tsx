interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-xl'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const bg =
    variant === 'light'
      ? 'bg-[#57661C] border-[#434F15] text-white'
      : 'bg-[#57661C] border-[#E5B832]/85 text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span
        className={`h-1 rounded-full bg-[#E5B832] mb-0.5 ${
          size === 'sm' ? 'w-4' : size === 'lg' ? 'w-7' : 'w-5'
        }`}
      />
      <span
        className={`font-display font-normal leading-none tracking-tight ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-[11px] sm:text-xs'
        }`}
      >
        DMTB
      </span>
    </span>
  );
}
