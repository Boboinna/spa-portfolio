export default function Projects({ projects }) {
  return (
    <div className="text-left">
      <h2 className="mb-4 text-xl font-semibold text-slate-800">Projects</h2>

      {projects.length === 0 ? (
        <p className="text-slate-500">No projects yet. Add one above to get started.</p>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <article key={project.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-lg font-semibold text-slate-800">{project.title}</h3>
              <p className="text-slate-600">{project.description}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
