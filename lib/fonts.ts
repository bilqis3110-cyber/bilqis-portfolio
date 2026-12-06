import {
  Gloock,
  Martian_Mono,
  Nanum_Pen_Script,
  Schibsted_Grotesk,
} from "next/font/google";

/** Display: a high-contrast serif with quirky, dreamy curves. */
export const gloock = Gloock({
  subsets: ["latin"],
  variable: "--font-gloock",
  display: "swap",
  weight: "400",
});

/** Body + UI. */
export const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

/** Instruments, flight codes, labels. */
export const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
  axes: ["wdth"],
});

/** Handwritten notes, like the margin of a school notebook. */
export const nanumPen = Nanum_Pen_Script({
  subsets: ["latin"],
  variable: "--font-nanum-pen",
  display: "swap",
  weight: "400",
});
