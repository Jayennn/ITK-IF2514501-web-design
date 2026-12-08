import type {
  EmblaCarouselType,
  EmblaOptionsType,
  EmblaPluginType,
} from "embla-carousel";
import { type ComputedRef, type InjectionKey, inject, type Ref } from "vue";

export type CarouselApi = EmblaCarouselType;

export type CarouselContext = {
  carouselRef: Ref<HTMLElement | undefined>;
  api: Ref<CarouselApi | undefined>;
  opts?: EmblaOptionsType;
  plugins?: EmblaPluginType[];
  orientation: "horizontal" | "vertical";
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: ComputedRef<boolean>;
  canScrollNext: ComputedRef<boolean>;
};

export const CAROUSEL_KEY: InjectionKey<CarouselContext> = Symbol("carousel");

export function useCarousel(): CarouselContext {
  const context = inject(CAROUSEL_KEY);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}
