export interface Artwork {
  id: string
  title: string
  category: string
  year: string
  dimensions: string
  medium: string
  description: string
  imagePath?: string // Initially empty placeholder for user's actual designs
  aspectRatio: "portrait" | "landscape" | "square"
  wall: "left" | "right"
  position: number // 0 to 1 along the corridor path
}

export const GALLERY_EXHIBITS: Artwork[] = [
  {
    id: "exhibit-01",
    title: "Typographic Resonance I",
    category: "Identity & Typography",
    year: "2026",
    dimensions: "840 × 1188 mm",
    medium: "Silkscreen Print on Munken Lynx 300gsm",
    description: "An exploration of structural contrast, tension, and whitespace within editorial architecture.",
    imagePath: "",
    aspectRatio: "portrait",
    wall: "left",
    position: 0.12,
  },
  {
    id: "exhibit-02",
    title: "Chroma Matrix 04",
    category: "Generative Systems",
    year: "2025",
    dimensions: "1000 × 1400 mm",
    medium: "Archival Pigment Print on Hahnemühle Photo Rag",
    description: "A generative chromatic grid exploring algorithmic vibration and perceptual boundaries.",
    imagePath: "",
    aspectRatio: "portrait",
    wall: "right",
    position: 0.22,
  },
  {
    id: "exhibit-03",
    title: "Spatial Manifesto II",
    category: "Editorial & Publication",
    year: "2025",
    dimensions: "1200 × 800 mm",
    medium: "Offset Lithography, Spot Gloss Varnish",
    description: "A study in modular layouts, rhythm, and typographic sequencing for exhibition catalogs.",
    imagePath: "",
    aspectRatio: "landscape",
    wall: "left",
    position: 0.36,
  },
  {
    id: "exhibit-04",
    title: "Tactile Artifact 08",
    category: "Packaging & Physical Form",
    year: "2026",
    dimensions: "600 × 600 mm",
    medium: "Blind Deboss & Foil Stamp on Colorplan Slate",
    description: "Physical packaging architecture investigating haptic engagement and geometric purity.",
    imagePath: "",
    aspectRatio: "square",
    wall: "right",
    position: 0.48,
  },
  {
    id: "exhibit-05",
    title: "Kinetic Signal System",
    category: "Creative Technology",
    year: "2026",
    dimensions: "900 × 1200 mm",
    medium: "Screenprint & Reactive Ink",
    description: "Environmental wayfinding study bridging tangible print artifacts and computational displays.",
    imagePath: "",
    aspectRatio: "portrait",
    wall: "left",
    position: 0.62,
  },
  {
    id: "exhibit-06",
    title: "Monolith Exhibition Poster",
    category: "Exhibition Poster",
    year: "2025",
    dimensions: "1000 × 1500 mm",
    medium: "Screenprint in 3 Pantone Inks on Metapaper Rough",
    description: "Commemorative poster series designed for the retrospective architectural showcase.",
    imagePath: "",
    aspectRatio: "portrait",
    wall: "right",
    position: 0.74,
  },
  {
    id: "exhibit-07",
    title: "Form & Void Studies",
    category: "Brand Architecture",
    year: "2026",
    dimensions: "1200 × 840 mm",
    medium: "Archival Print, Solid Oak Framing",
    description: "A series of minimalist corporate identities rooted in modernist Swiss principles.",
    imagePath: "",
    aspectRatio: "landscape",
    wall: "left",
    position: 0.86,
  },
]
