export const landingSection = {
  breakout: 'relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2',
  section: 'mb-12 md:mb-20 lg:mb-[120px]',
  sectionHeader: 'mb-5 flex items-baseline justify-between gap-3 md:mb-8 md:gap-4',
  sectionTitle:
    'm-0 font-(family-name:--font-unbounded) text-[18px] font-medium text-black/60 md:text-[20px]',
  sectionContent: 'mx-auto w-full max-w-[1280px]',
  productGrid: 'grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3',
  imageGrid: 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5',
  viewAll:
    'inline-flex min-h-11 shrink-0 items-center font-(family-name:--font-pt-sans-caption) text-[14px] font-normal text-dark no-underline transition-opacity hover:opacity-60',
  splitGrid: 'grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5',
  duoGrid: 'grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5',
  carouselBtn:
    'flex size-10 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-dark transition-colors hover:bg-[#f5f5f5] md:size-9',
  editorialTitle:
    'absolute top-4 left-4 z-1 m-0 max-w-[calc(100%-2rem)] font-(family-name:--font-unbounded) text-sm font-normal md:top-[29px] md:left-[22px] md:text-base',
  splitRow: 'flex flex-col items-center gap-6 md:flex-row md:gap-8 xl:gap-32',
  splitEditorial: 'relative aspect-630/850 w-full max-w-[630px] shrink-0 overflow-hidden md:w-1/2',
  splitCard: 'w-full max-w-[413px] md:w-1/3',
} as const;
