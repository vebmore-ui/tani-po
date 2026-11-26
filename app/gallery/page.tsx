import type { Metadata } from "next"
import CurvedGallery from "@/components/ui/curved-gallery"

export const metadata: Metadata = {
  title: "Exhibition Gallery — Tanisha Chatterjee",
  description: "Immersive curved graphic design portfolio gallery and architectural exhibition hallway.",
}

export default function GalleryPage() {
  return <CurvedGallery />
}
