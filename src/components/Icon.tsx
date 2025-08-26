type IconType = {
  name: string;
  src: string;
};

export function Icon({ icon }: { icon: IconType }) {
  return (
    <div className="w-full max-w-[8rem]">
      <div
        aria-label={icon.name}
        className="w-full h-28 rounded-xl p-2 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex flex-col items-center justify-center transform-gpu transition-transform duration-200 ease-out hover:scale-[1.2]"
      >
        <img
          src={icon.src}
          loading="lazy"
          decoding="async"
          alt={`${icon.name} logo`}
          className="h-12 w-auto object-contain"
        />
        <span className="mt-2 text-sm font-medium text-neutral-700 dark:text-neutral-200 text-center break-words">
          {icon.name}
        </span>
      </div>
    </div>
  );
}
