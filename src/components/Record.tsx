import { allCertificates, awards, certificates, education, volunteering } from '@/data/content'

export default function Record() {
  return (
    <section id="education" className="record">
      <div className="record-main">
        <h2>Studying while shipping</h2>
        {education.map((e) => (
          <article key={e.title}>
            <h3>{e.title}</h3>
            <p>{e.place}</p>
            <p className="when">{e.when}</p>
          </article>
        ))}
      </div>
      <div className="record-side">
        <div>
          <h3>Competitions</h3>
          <ul>
            {awards.map((a) => <li key={a.title}>{a.title}, {a.when}</li>)}
          </ul>
        </div>
        <div>
          <h3>Volunteering</h3>
          <ul>
            {volunteering.map((v) => <li key={v}>{v}</li>)}
          </ul>
        </div>
      </div>
      <div className="certs">
        <h3>Certificates</h3>
        <ul>
          {certificates.map((c) => (
            <li key={c.name}><a href={c.href} target="_blank" rel="noopener">{c.name}</a></li>
          ))}
        </ul>
        <a className="certs-all" href={allCertificates} target="_blank" rel="noopener">Open the full certificate folder</a>
      </div>
    </section>
  )
}
