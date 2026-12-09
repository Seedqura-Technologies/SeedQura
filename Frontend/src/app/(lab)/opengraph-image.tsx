import { ImageResponse } from "next/og";
import { OgCard } from "@/components/cgr/OgCard";

export const alt = "Seedqura — independent research lab for clinic and field";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard />, { ...size });
}
