import "../styles/gzf-card.css";

export default function GzfTablerCard({ name, pronouns, table, bio, image, website }) {
  const imgSrc = image ? `/tablers/${image}.png` : "/grid_logo_20241.png";
  return (
    <article className="gzf-card gzf-tabler-card">
      <img
        className="gzf-tabler-image"
        loading="eager"
        decoding="async"
        src={imgSrc}
      />

      <div class="table-info">
        Table {table}
      </div>

      <h3 className="tabler-header">
        {name}
      </h3>

      <p className="pronouns">{pronouns}</p>

      <p className="bio">{bio}</p>
    </article>
  );
}
