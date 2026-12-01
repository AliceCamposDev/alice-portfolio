import "./certificationCard.css";

export interface CertificationCardProps {
  title?: string;
  img?: string;
  pdfUrl?: string;
  badge?: string;
  isPlaceholder?: boolean;
}

export default function CertificationCard({
  title = "Em breve",
  img = "/assets/project_thumb/placeholder.jpg",
  pdfUrl,
  badge,
  isPlaceholder = false,
}: CertificationCardProps) {
  const cardContent = (
    <>
      <div className="cert-card__media">
        {isPlaceholder ? (
          <div className="cert-card__placeholder" aria-hidden="true">
            <span>✦</span>
          </div>
        ) : (
          <img src={img} alt={title} loading="lazy" />
        )}
      </div>

      <div className="cert-card__body">
        {badge && <span className="cert-card__badge">{badge}</span>}
        <h3 className="cert-card__title">{title}</h3>
        {pdfUrl && (
          <span className="cert-card__cta">
            Ver certificado <span aria-hidden="true">↗</span>
          </span>
        )}
      </div>
    </>
  );

  if (pdfUrl && !isPlaceholder) {
    return (
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="cert-card cert-card--interactive"
      >
        {cardContent}
      </a>
    );
  }

  return (
    <article
      className={
        isPlaceholder ? "cert-card cert-card--placeholder" : "cert-card"
      }
    >
      {cardContent}
    </article>
  );
}
