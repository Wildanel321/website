export default function ManagementCard({ person }) {
  return (
    <article className="management-card">
      <div className="management-portrait">
        {person.photo ? (
          <img
            src={person.photo}
            alt={`Foto resmi ${person.name}, ${person.role}`}
            width="400"
            height="500"
            loading="lazy"
          />
        ) : (
          <>
            <span className="management-initials" aria-hidden="true">
              {person.initials}
            </span>
            <span className="management-photo-hint">Foto Resmi Menyusul</span>
          </>
        )}
      </div>
      <div className="management-body">
        <span className="management-role">{person.role}</span>
        <h3 className="management-name">{person.name}</h3>
        <p className="management-desc">{person.description}</p>
      </div>
    </article>
  );
}
