import { useSuspenseQuery } from "@tanstack/react-query"
import { Link, createFileRoute } from "@tanstack/react-router"
import { Suspense } from "react"
import { fetchSectionLibrary } from "~/api/large-page"

type SectionDefinition = {
  id: string
  order: number
  title: string
  blurb: string
}

const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    id: "nebula-metals",
    order: 0,
    title: "Nebula Metals",
    blurb: "Iridescent sci-fi plating captured from deep-space refineries.",
  },
  {
    id: "rainforest-foliage",
    order: 1,
    title: "Rainforest Foliage",
    blurb: "Leaf litter, bark, and lush moss scanned under diffuse domes.",
  },
  {
    id: "glacial-ice",
    order: 2,
    title: "Glacial Ice",
    blurb: "Volumetric ice shelves with subsurface scattering tuned for film.",
  },
  {
    id: "volcanic-rock",
    order: 3,
    title: "Volcanic Rock",
    blurb: "Basalt veins, pumice, and lava crust captured at 16k.",
  },
]

const sectionQueryOptions = (section: SectionDefinition) => ({
  queryKey: ["library-section", section.id],
  queryFn: () => fetchSectionLibrary(section.order),
})

export const Route = createFileRoute("/")({
  loader: ({ context }) => {
    for (const section of SECTION_DEFINITIONS) {
      void context.queryClient.ensureQueryData(sectionQueryOptions(section))
    }
  },
  component: LargeLibraryRoute,
})

function LargeLibraryRoute() {
  return (
    <main className="library-page">
      <section className="library-hero">
        <p className="library-tagline">Streaming demo</p>
        <h1 className="library-title">Gigantic library listing</h1>
        <p className="library-copy">
          Each block below issues its own TanStack Query. Queries are kicked off in the loader but not awaited,
          allowing the HTML shell to stream immediately while every section hydrates independently.
        </p>
      </section>

      <section className="library-content">
        <div className="library-wrapper">
          {SECTION_DEFINITIONS.map((section) => (
            <SectionPanel key={section.id} section={section} />
          ))}
        </div>
      </section>
    </main>
  )
}

function SectionPanel({ section }: { section: SectionDefinition }) {
  return (
    <section id={section.id} className="library-section">
      <div className="library-section__header">
        <span className="library-pill">{section.title}</span>
        <p className="library-section__blurb">{section.blurb}</p>
      </div>
      <Suspense fallback={<SectionSkeleton />}>
        <SectionGrid section={section} />
      </Suspense>
    </section>
  )
}

function SectionGrid({ section }: { section: SectionDefinition }) {
  const { data } = useSuspenseQuery(sectionQueryOptions(section))

  return (
    <div className="library-section__body">
      {data.map((category) => (
        <Link
          key={`${section.id}-${category.id}`}
          to="/article/$sectionId/$categoryId"
          params={{ sectionId: section.id, categoryId: String(category.id) }}
          className="library-category-link"
        >
          <article className="library-category">
            <header className="library-category__header">
              <div className="library-category__titles">
                <p className="library-category__eyebrow">
                  Cluster #
                  {category.id}
                </p>
                <h2 className="library-category__title">{category.title}</h2>
              </div>
              <span className="library-category__count">
                {category.assets.length}
                {" "}
                assets
              </span>
            </header>
            <p className="library-category__summary">{category.summary}</p>
            <div className="library-grid">
              {category.assets.map((asset) => (
                <div key={asset.id} className="library-asset">
                  <p className="library-asset__name">{asset.name}</p>
                  <p className="library-asset__resolution">{asset.resolution}</p>
                  <p className="library-asset__description line-clamp-3">{asset.description}</p>
                  <div className="library-asset__tags">
                    {asset.tags.map((tag) => (
                      <span key={tag} className="library-asset__tag">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </Link>
      ))}
    </div>
  )
}

function SectionSkeleton() {
  return (
    <div className="library-section__body">
      {Array.from({ length: 3 }).map((_, idx) => (
        <article key={idx} className="library-skeleton">
          <div className="library-skeleton__bar library-skeleton__bar--title" />
          <div className="library-skeleton__bar library-skeleton__bar--copy" />
          <div className="library-grid">
            {Array.from({ length: 12 }).map((__, cardIndex) => (
              <div key={cardIndex} className="library-skeleton__tile" />
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}
