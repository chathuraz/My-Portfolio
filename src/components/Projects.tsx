import { moreProjects, profile, projects } from '@/data/content'

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>University, open source and my own time</h2>
      <ul className="rows">
        {projects.map((p) => {
          const row = (
            <>
              <h3>{p.title}</h3>
              <div>
                <p>{p.text}</p>
                <p className="row-meta">{p.meta}</p>
              </div>
              {p.href && <span className="row-go">Code</span>}
            </>
          )
          return (
            <li key={p.title}>
              {p.href ? (
                <a className="row" href={p.href} target="_blank" rel="noopener">{row}</a>
              ) : (
                <div className="row">{row}</div>
              )}
            </li>
          )
        })}
      </ul>
      <p className="more">
        Also on GitHub:{' '}
        {moreProjects.map((p) => (
          <span key={p.title}>
            <a href={p.href} target="_blank" rel="noopener">{p.title}</a>,{' '}
          </span>
        ))}
        and <a href={profile.github} target="_blank" rel="noopener">everything else</a>.
      </p>
    </section>
  )
}
