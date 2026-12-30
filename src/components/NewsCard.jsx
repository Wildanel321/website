import { Link } from 'react-router-dom';

export default function NewsCard({ article }) {
  return (
    <article className="news-card">
      <div className="news-media">
        <img
          src={article.image}
          alt={article.imageAlt}
          width="640"
          height="400"
          loading="lazy"
        />
      </div>
      <div className="news-body">
        <div className="news-meta">
          <span className={`label-tag ${article.isPlaceholder ? 'label-tag-draft' : ''}`}>
            {article.category}
          </span>
          <span>{article.dateLabel}</span>
        </div>
        <h3 className="news-title">
          <Link to={`/berita/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="news-excerpt">{article.excerpt}</p>
        <div>
          <Link to={`/berita/${article.slug}`} className="text-link">
            Baca Artikel
          </Link>
        </div>
      </div>
    </article>
  );
}
