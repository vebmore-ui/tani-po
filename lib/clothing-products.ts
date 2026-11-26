export type ApparelCategory = "Jersey Design" | "T-shirt Graphics" | "Apparel Design"

export interface ClothingProduct {
  id: string
  name: string
  /** Front mockup image path */
  imagePath: string | null
  /** Optional back mockup image path — enables Front / Back artwork toggle */
  backImagePath?: string | null
  category: ApparelCategory
  projectType: string
  description: string
  elements: string[]
  /** Populated only when specific tools are provided */
  software?: string[]
  /** Marks neutral studio mockups where custom graphic artwork is pending */
  isPlaceholder?: boolean
}

export const CLOTHING_PRODUCTS: ClothingProduct[] = [
  {
    id: "tee-01",
    name: "Crimson Stripes F.C.",
    imagePath: "/jersey-crimson-front.png",
    backImagePath: "/jersey-crimson-back.png",
    category: "Jersey Design",
    projectType: "Sportswear Graphics",
    description:
      "Midnight navy match kit built around a tonal tiger-stripe sublimation pattern, crimson and gold trim, a custom crowned-tiger club crest, and arched #6 back lettering.",
    elements: [
      "Heraldic Club Crest",
      "Tonal Tiger Sublimation",
      "Arched Wordmark & Numeral 6",
      "Seam Piping & Trim",
    ],
    isPlaceholder: false,
  },
  {
    id: "tee-02",
    name: "Graphic Study 02",
    imagePath: "/tshirt-02.svg",
    backImagePath: null,
    category: "T-shirt Graphics",
    projectType: "Streetwear Concept",
    description:
      "Washed charcoal heavyweight tee mockup reserved for upcoming chest and back typographic print exploration.",
    elements: ["Mockup Silhouette", "Matte Charcoal Ground", "Ribbed Collar Study"],
    isPlaceholder: true,
  },
  {
    id: "tee-03",
    name: "Graphic Study 03",
    imagePath: "/tshirt-03.svg",
    backImagePath: null,
    category: "T-shirt Graphics",
    projectType: "Merchandise Design",
    description:
      "Warm stone cotton garment study prepared for editorial merchandise placement and multi-pass screenprint testing.",
    elements: ["Mockup Silhouette", "Warm Stone Base", "Drape Reference"],
    isPlaceholder: true,
  },
  {
    id: "tee-04",
    name: "Graphic Study 04",
    imagePath: "/tshirt-04.svg",
    backImagePath: null,
    category: "Apparel Design",
    projectType: "Editorial Merch",
    description:
      "Chalk off-white canvas tee frame reserved for minimalist mark placement and high-contrast ink testing.",
    elements: ["Mockup Silhouette", "Off-White Cotton Base", "Garment Proportions"],
    isPlaceholder: true,
  },
]
