export default function SectionTitle({
  eyebrow,
  title,
  lead,
  centered = false,
  light = false,
  as: HeadingTag = 'h2',
}) {
  return (
    <div className={`section-header ${centered ? 'section-header-centered' : ''}`}>
      {eyebrow && (
        <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</p>
      )}
      <HeadingTag>{title}</HeadingTag>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}
