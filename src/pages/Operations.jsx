import Seo from "../components/Seo.jsx";

const OPERATIONS = [
  {
    title: "Turning",
    text: "Precision CNC and conventional turning for bushes, pins, sleeves, and custom cylindrical parts.",
  },
  {
    title: "Milling",
    text: "Accurate milling for keyways, wrench flats, slots, and custom fixture features.",
  },
  {
    title: "Honing",
    text: "Precision internal bore honing for mirror finish, exact roundness, and tight tolerances.",
  },
  {
    title: "Cylindrical Grinding",
    text: "Finish OD and ID cylindrical grinding for tight concentricity and press-fit accuracy.",
  },
];

export function OperationsSection({ asPage = false }) {
  return (
    <section id="operations" className="section alt reveal">
      <div className="container">
        {asPage ? <h1>Our Operations</h1> : <h2>Our Operations</h2>}
        <p className="muted">We are specialist in Operations including:</p>
        <div className="grid grid-4">
          {OPERATIONS.map((op) => (
            <div key={op.title} className="card op-card">
              <h3>{op.title}</h3>
              <p>{op.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Operations() {
  return (
    <>
      <Seo
        title="Our Operations | SPREXX Manufacturing, Chennai"
        description="We are specialist in Operations including Turning, Milling, Honing, and Cylindrical Grinding at SPREXX Manufacturing, Chennai."
      />
      <OperationsSection asPage />
    </>
  );
}

