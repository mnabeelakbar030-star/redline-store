import { Accordion } from "../../components/ui/Accordion";
import { demoQuestions } from "../../data/studio";
export function ContactFAQ() {
  return (
    <aside className="contact-faq">
      <p className="eyebrow muted">A few things, considered</p>
      <h2>Questions along the way.</h2>
      <p className="muted">
        A little clarity about the collection and this demo experience.
      </p>
      {demoQuestions.map((question) => (
        <Accordion title={question.title} key={question.title}>
          <p>{question.answer}</p>
        </Accordion>
      ))}
      <div className="contact-address">
        <span className="eyebrow muted">Demo email address</span>
        <p>hello@example.com</p>
        <span className="small muted">Example only. No monitored inbox.</span>
      </div>
    </aside>
  );
}
