export default function ProjectCard({ project }) {
  const { title, description, tags, liveUrl, repoUrl } = project

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 flex-1 leading-relaxed">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-4 text-sm font-semibold">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 hover:underline"
        >
          Live demo
        </a>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-600 hover:underline"
        >
          Source code
        </a>
      </div>
    </article>
  )
}