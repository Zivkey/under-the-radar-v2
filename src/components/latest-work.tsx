import { Section } from "@/components/section";
import { SelectedWork } from "@/components/selected-work";
import { ShelfPreloader } from "@/components/shelf-preloader";
import "./latest-work.css";

/**
 * Latest work as a row of clear CD cases (the agency's SelectedWork package, WebGL2),
 * in a pale grey room (added to the package): click, drag, arrows or keys to browse; the case in the
 * middle opens its film. The section is one screen tall with the shelf in the middle;
 * `cdw-utr` (latest-work.css) sizes the shelf and quiets the caption. Its pictures are
 * fetched in the background as soon as the page has loaded (ShelfPreloader).
 */
export function LatestWork() {
  return (
    <Section tone="mist" id="latest" className="relative z-10 flex h-dvh min-h-[640px] items-center overflow-hidden bg-[#f0f0ee] pb-[12dvh] text-ink">
      <ShelfPreloader />
      <SelectedWork className="cdw-utr" room="light" />
    </Section>
  );
}
