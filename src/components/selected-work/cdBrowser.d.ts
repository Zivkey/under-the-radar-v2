export type CdBrowserOptions = {
  /** folder of the pictures, with a slash at the end */
  base: string
  items: { disc: string; spine: string }[]
  /** a stage narrower than this (px) gets the phone arrangement; default 820 */
  breakAt?: number
  onActive?: (index: number) => void
  onOpen?: (index: number) => void
  /** false when the opening starts, true when the caption may show */
  onIntro?: (done: boolean) => void
  onReady?: () => void
  onError?: (error: unknown) => void
}
export class CdBrowser {
  constructor(canvas: HTMLCanvasElement, options: CdBrowserOptions)
  /** true when the browser has no WebGL2 */
  failed?: boolean
  step(by: number): void
  go(index: number): void
  replay(): void
  /** the backdrop (UTR edit: typed here; the method is part of cdBrowser.js) */
  room(kind: 'white' | 'light' | 'grey' | 'black'): void
  destroy(): void
}
