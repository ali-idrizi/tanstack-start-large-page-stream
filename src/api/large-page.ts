export type LibraryCategory = {
  id: number
  title: string
  summary: string
  assets: {
    id: string
    name: string
    resolution: string
    tags: string[]
    description: string
  }[]
}

const SECTION_SLICE = 4

const THEMES = [
  "Nebula Metals",
  "Rainforest Foliage",
  "Glacial Ice",
]

const LOREM
  = "Dense procedural material built for cinematic renders. Highly detailed displacement, roughness, and albedo layers tuned for photorealistic workflows."

const LONG_DESCRIPTION = Array.from({ length: 6 })
  .map((_, ix) => `${ix + 1}. ${LOREM}`)
  .join(" ")

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function buildCategory(sectionIndex: number, absoluteIndex: number): LibraryCategory {
  const theme = THEMES[sectionIndex % THEMES.length]!
  const categoryOrdinal = absoluteIndex + 1
  const assetCount = 120 + ((sectionIndex * 5 + categoryOrdinal) % 10)

  const assets = Array.from({ length: assetCount }, (_, assetIndex) => ({
    id: `${sectionIndex + 1}-${categoryOrdinal}-${assetIndex + 1}`,
    name: `${theme} Asset ${categoryOrdinal}.${assetIndex + 1}`,
    resolution: `${4 + ((assetIndex + sectionIndex + categoryOrdinal) % 8)}k`,
    tags: [theme.split(" ")[0]!.toLowerCase(), `set-${sectionIndex + 1}`, `pack-${categoryOrdinal}`],
    description: LONG_DESCRIPTION,
  }))

  return {
    id: categoryOrdinal,
    title: `${theme} Cluster ${categoryOrdinal}`,
    summary: `${theme} toolkit featuring ${assetCount} high-resolution variants tailored for real-time + offline pipelines.`,
    assets,
  }
}

export async function fetchSectionLibrary(sectionIndex: number): Promise<LibraryCategory[]> {
  const latency = 250 + Math.floor(Math.random() * 250)
  await delay(latency)

  const start = sectionIndex * SECTION_SLICE
  return Array.from({ length: SECTION_SLICE }, (_, idx) => buildCategory(sectionIndex, start + idx))
}
