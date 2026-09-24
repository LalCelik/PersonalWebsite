import { Contact } from "../components/Contact.js";
import CircuitDecoration from "../components/CircuitDecoration.js";

export default function ContactPage() {
  return (
    <div className="deco-page">
      <CircuitDecoration />

      <section id="contact" className="section">
        <Contact />
      </section>
    </div>
  );
}
