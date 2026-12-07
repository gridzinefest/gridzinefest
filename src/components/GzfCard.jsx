import "../styles/gzf-card.css";

function Link({ text, url }) {
  if (url) {
    return <a href={url}>{text}</a>;
  } else {
    return <span>{text}</span>;
  }
}

function ListItem({ prefix, name, url }) {
  return (
    <li>
      <span>{prefix} </span>
      <Link text={name} url={url} />
    </li>
  )
}

export default function GzfCard({ year, artist, lettering, location, details, links, link }) {
  return (
    <article className="gzf-card">
      <img
        className="gzf-card-image"
        loading="eager"
        decoding="async"
        src={`/posters/gzf-${year}-card.jpg`}
        alt={`grid zine event poster ${year}`}
      />

      <h2>{year}</h2>

      <ul>
        <ListItem prefix="Poster art: " {...artist} />
        {lettering && <ListItem prefix="Lettering: " {...lettering} />}
        {location && <ListItem prefix="Location:" {...location} />}
        {details && <li><span className="details">{details}</span></li>}
        {(links || []).map((link) => (
          <li>
            {link.prefix ? link.prefix + " " : ""}
            <a key={link.url} href={link.url}>{link.text}</a>
          </li>
        ))}
        {link && (
          <li>
            <a className="btn btn-accent deets-link" href={link}>
              tabler list & deets
            </a>
          </li>
        )}
      </ul>
    </article>
  );
}
