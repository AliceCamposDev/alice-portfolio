import "./certifications.css";
import CertificationCard, {
  type CertificationCardProps,
} from "../certificationCard/certificationCard";

const CERTIFICATIONS: CertificationCardProps[] = [
  {
    title: "Prompt Engineering Techniques",
    img: "/assets/certifications/T99OTKBH.webp",
    pdfUrl: "/assets/certifications/T99OTKBH.pdf",
    badge: "AI & LLMs",
  },
  {
    title: "LLMs Architecture & Structure",
    img: "/assets/certifications/9NHM6SNC.webp",
    pdfUrl: "/assets/certifications/9NHM6SNC.pdf",
    badge: "AI & LLMs",
  },
  {
    title: "Em breve",
    isPlaceholder: true,
  },
  {
    title: "Em breve",
    isPlaceholder: true,
  },
  {
    title: "Em breve",
    isPlaceholder: true,
  },
];

export default function Certifications() {
  const completedCount = CERTIFICATIONS.filter((c) => !c.isPlaceholder).length;

  return (
    <section
      className="certifications section-card"
      aria-labelledby="certifications-title"
    >
      <div className="section-heading">
        <h2 id="certifications-title">Certifications</h2>
        <span className="section-heading__tag">
          {completedCount} completed
        </span>
      </div>

      <div className="certifications-grid">
        {CERTIFICATIONS.map((cert, index) => (
          <CertificationCard key={`${cert.title}-${index}`} {...cert} />
        ))}
      </div>
    </section>
  );
}
