const developerName = import.meta.env.VITE_DEVELOPER_NAME || "malak abouzeid";

export function About() {
  return (
    <div className="page-shell">
      <section className="about-section">
        <p className="eyebrow">AI Engineer Intern Technical Assessment</p>
        <h1>{developerName}</h1>
        <p>
          I built this full stack weather application to demonstrate frontend, backend, API
          integration, database persistence, CRUD operations, and export functionality.
        </p>
        <p>
          Product Manager Accelerator helps professionals build product management skills through
          practical learning, community support, career resources, and applied project experience.
        </p>
        <p>
          This project was created for the AI Engineer Intern technical assessment and combines a
          guided weather search interface with a production-style Express and MongoDB API.
        </p>
      </section>
    </div>
  );
}
