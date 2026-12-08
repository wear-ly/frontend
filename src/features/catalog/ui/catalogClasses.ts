export const catalogSection = {
  banner:
    'relative left-1/2 mb-12 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden bg-(image:--catalog-banner-image-mobile) bg-cover bg-center bg-no-repeat after:pointer-events-none after:absolute after:inset-0 max-md:h-dvh max-md:after:bg-linear-to-b max-md:after:from-black/30 max-md:after:from-[13%] max-md:after:to-transparent max-md:after:to-[117%] md:mb-6 md:h-[clamp(520px,59.03vw,850px)] md:bg-(image:--catalog-banner-image) md:bg-[center_18%] md:after:bg-black/20',
  bannerContainer: 'layout-container relative z-1 box-border h-full',
  bannerContent:
    'box-border flex h-full w-full flex-col max-md:items-center max-md:pt-[calc(var(--site-header-offset)+84px)] max-md:pb-[58px] max-md:text-center md:max-w-[600px] md:pt-[calc(var(--site-header-offset)+80px)] md:pb-16',
  bannerTitle:
    'm-0 mb-3 max-w-[320px] font-(family-name:--font-unbounded) text-[32px] leading-[1.25] font-bold text-white md:max-w-[560px] md:text-4xl md:leading-[1.15]',
  bannerDescription:
    'm-0 mb-5 max-w-[36rem] font-(family-name:--font-poppins) text-base font-light text-white max-md:leading-6 md:mb-[42px] md:max-w-[413px] md:leading-relaxed',
  bannerButton:
    'max-md:mt-auto max-md:h-14 max-md:w-full max-md:bg-[#131118] max-md:font-(family-name:--font-unbounded) max-md:font-normal max-md:normal-case',
} as const;

export const catalogPage = {
  content: 'scroll-mt-[var(--site-header-offset)]',
  breadcrumbs: 'mb-6',
} as const;

export const catalogToolbar = {
  root: 'mb-6 flex h-[62px] items-center justify-between gap-3 md:h-auto',
  controls: 'flex min-w-0 items-center gap-[27px] md:gap-8',
  control:
    'inline-flex min-h-11 shrink-0 cursor-pointer items-center border-0 bg-transparent px-0 text-left font-(family-name:--font-unbounded) text-base font-normal text-dark md:px-4 [&_svg]:ml-1.5 [&_svg]:size-5 [&_svg]:shrink-0 md:[&_svg]:ml-2.5 md:[&_svg]:size-6',
  stylesCount:
    'shrink-0 font-(family-name:--font-poppins) text-base font-light whitespace-nowrap text-dark',
} as const;

export const catalogFilterPanel = {
  overlay: 'fixed inset-0 z-120',
  backdrop: 'absolute inset-0 border-none bg-black/40 transition-opacity',
  aside:
    'absolute inset-y-0 right-0 flex h-full w-full max-w-full flex-col bg-white text-black shadow-[-8px_0_32px_rgb(0_0_0/12%)] transition-transform duration-300 ease-out md:w-[min(100%,420px)]',
  header: 'flex h-16 shrink-0 items-center justify-between gap-3 px-5 md:px-6',
  title: 'm-0 text-xl font-medium md:text-[22px]',
  closeBtn:
    'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-black',
  body: 'min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 md:px-6',
  footer:
    'shrink-0 space-y-3 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-6 md:pb-6',
  applyBtn:
    'flex h-12 w-full cursor-pointer items-center justify-center rounded-[10px] border border-black bg-black text-base font-medium text-white',
  clearBtn:
    'flex h-12 w-full cursor-pointer items-center justify-center rounded-[10px] border border-black bg-white text-base font-medium text-black',
  accordionBtn:
    'flex w-full min-h-14 cursor-pointer items-center justify-between gap-3 border-none bg-transparent px-0 py-3 text-left text-base font-medium text-black',
  optionList: 'm-0 flex list-none flex-col gap-1 px-0 pt-0 pb-4',
  optionLabel:
    'flex min-h-11 cursor-pointer items-center gap-3 text-[15px] leading-none text-black',
} as const;

export const catalogGrid = {
  root: 'grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-3 md:gap-y-15 md:gap-x-5',
} as const;

export const catalogProductCard = {
  root: 'flex w-full min-w-0 max-w-[413px] flex-col',
  imageWrap: 'relative aspect-258/387 h-full shrink-0 overflow-hidden',
  addToCartBtn:
    'absolute right-2 bottom-2 flex h-10 w-10 items-center justify-center rounded-full border-none bg-black text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-[#C4C4C4] disabled:text-white/70 disabled:hover:bg-[#C4C4C4] md:right-4 md:bottom-4',
  meta: 'mb-3 flex items-start justify-between gap-2 md:mb-4',
  stockStatus: 'mt-2 min-h-4 text-xs font-light text-gray md:mt-3',
} as const;

export const catalogLoadMore = {
  root: 'mt-6 text-center md:mt-13',
  summary: 'mb-6 font-light',
  button: 'btn-primary mx-auto',
} as const;
