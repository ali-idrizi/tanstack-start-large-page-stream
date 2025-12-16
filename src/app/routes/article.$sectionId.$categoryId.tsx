import { Link, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/article/$sectionId/$categoryId")({
  component: ArticleRoute,
})

function ArticleRoute() {
  const { sectionId, categoryId } = Route.useParams()

  return (
    <main className="library-page">
      <section className="library-hero">
        <p className="library-tagline">Library article</p>
        <h1 className="library-title">
          {`Section ${sectionId} · Cluster ${categoryId}`}
        </h1>
        <p className="library-copy">
          This route intentionally renders no additional data. It simply proves that each card on the main page can
          deep-link into its own standalone view while queries keep streaming in the background.
        </p>
        <Link to="/" className="article-back-link">
          Back to streaming view
        </Link>
      </section>
    </main>
  )
}
