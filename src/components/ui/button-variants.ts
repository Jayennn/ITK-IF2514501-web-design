import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[color,background-color,border-color,box-shadow,scale] duration-200 ease-snappy outline-none select-none focus-visible:ring-2 focus-visible:ring-primary/50 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-ink",
        cream: "bg-cream text-ink hover:bg-white",
        white: "bg-white text-primary hover:bg-neutral",
      },
      size: {
        md: "h-10 gap-2 px-6 text-base font-medium tracking-[-0.64px]",
        sm: "h-[34px] gap-1.5 px-3 text-xs font-normal tracking-[-0.48px]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariant = NonNullable<
  VariantProps<typeof buttonVariants>["variant"]
>;
export type ButtonSize = NonNullable<
  VariantProps<typeof buttonVariants>["size"]
>;
