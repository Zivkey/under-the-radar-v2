export type Film = {
  /** names the picture files in public/cd. Do not change it. */
  key: string
  client: string
  film: string
  /** where a click on the CD in the middle goes. Empty = "Coming soon". */
  href: string
}

/** The nine films, in the order they are browsed. */
export const FILMS: Film[] = [
  { key: 'creatine', client: 'Superpower', film: 'Substance 1832', href: 'https://www.youtube.com/watch?v=sRWSTXGCF38' },
  { key: 'micro', client: 'Superpower', film: 'Microplastics', href: 'https://www.youtube.com/watch?v=UofkoEFYA_4' },
  { key: 'eddie', client: 'Eddie & Danilo', film: 'Government Contracts', href: '' },
  { key: 'iman', client: 'Iman Gadzhi', film: 'The Principles', href: 'https://www.youtube.com/watch?v=1-izXBhkiHw' },
  { key: 'flow', client: 'Flow Ninja', film: 'The Website That Makes Money', href: 'https://www.youtube.com/watch?v=qmybSF8KqBM' },
  { key: 'nsima1', client: 'Nsima Inyang', film: 'Flow', href: 'https://www.youtube.com/watch?v=Cl-ZxESkEEA' },
  { key: 'nsima2', client: 'Nsima Inyang', film: 'Breathe Less', href: 'https://www.youtube.com/watch?v=RI_Yjw0vves' },
  { key: 'nino', client: 'Nino Popovic', film: 'From Dad’s Old Garage', href: 'https://www.youtube.com/watch?v=NXP7H7vDO4M' },
  { key: 'utr', client: 'Under the Radar', film: 'Uncopyable', href: 'https://www.youtube.com/watch?v=ttdBbHyK7yE' },
]
