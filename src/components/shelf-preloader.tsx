"use client";

import { useEffect } from "react";
import { preloadShelf } from "@/components/selected-work-preload";

/** Starts fetching the CD shelf's pictures in the background once the page has loaded. */
export function ShelfPreloader() {
  useEffect(() => preloadShelf(), []);
  return null;
}
