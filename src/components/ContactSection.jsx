import { ContactPanel } from './ContactPanel';

/** End of the home page: the same details and form as /contact. */
export function ContactSection() {
  return (
    <section id="contact" className="contactBand">
      <div className="adminAuthMain">
        <ContactPanel />
      </div>
    </section>
  );
}
