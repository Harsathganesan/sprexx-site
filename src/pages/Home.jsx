import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { COMPANY } from "../data.js";
import { ProductsSection } from "./Products.jsx";
import { OperationsSection } from "./Operations.jsx";

export default function Home() {
  return (
    <>
      <Seo
        title="SPREXX Manufacturing | Precision Drill Bush & Jig Bush Manufacturer in Chennai"
        description="SPREXX Manufacturing in Chennai makes headed, press-fit, slip fixed and custom drill bushes, dowel pins, locating pins, and grinding & honing job works."
      />
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Avadi, Chennai</p>
            <h1>Precision drill bush and jig bush manufacturer in Chennai</h1>
            <p className="lead">
              SPREXX Manufacturing makes drill bushes, liners, dowel pins, locating pins and custom
              jig components to your drawings and specifications. {COMPANY.tagline}
            </p>
            <div className="btn-row">
              <Link to="/contact" className="btn">Request a quote</Link>
              <Link to="/products" className="btn btn-ghost">View products</Link>
            </div>
          </div>
          <img
            className="hero-img"
            src="/images/sprexx-hero.jpeg"
            alt="SPREXX Manufacturing logo with precision drill bushes"
          />
        </div>
      </section>

      <section className="strip">
        <div className="container strip-row">
          {["Accuracy", "Quality", "Consistency", "Growth"].map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </section>

      <ProductsSection />
      <OperationsSection />
    </>
  );
}
