"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./FaqSection.module.css";

const faqs = [
  {
    q: "What services does Yimza Consult offer?",
    a: "We offer IT consultancy, practical training, academic support, and research and development for individuals and organisations.",
  },
  {
    q: "Who are your services designed for?",
    a: "We work with individuals, schools, hospitals, businesses, and public institutions at every experience level.",
  },
  {
    q: "What training programs do you offer?",
    a: "Programmes cover software development, data, cybersecurity, AI, cloud computing, project management, and digital skills. We tailor delivery to each group.",
  },
  {
    q: "How do I get started with Yimza Consult?",
    a: "Contact us by email, phone, or through the contact page. We’ll discuss your needs and recommend a suitable next step.",
  },
  {
    q: "Can you tailor services to our organisation?",
    a: "Yes. We tailor training, consultancy, and research to your organisation’s goals and requirements.",
  },
  {
    q: "Do you offer remote or online training?",
    a: "Yes. Training is available in person, online, or in a hybrid format, depending on the programme.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={`section ${styles.faq}`}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.header}>
            <span className="section-label">FAQ</span>
            <div className="gold-line" />
            <h2 className="section-title">
              Frequently Asked <span>Questions</span>
            </h2>
            <p className="section-subtitle" style={{ marginTop: 16 }}>
              Quick answers about our services and training.
            </p>
          </div>

          <div className={styles.list}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`${styles.item} ${open === i ? styles.active : ""}`}
              >
                <button
                  className={styles.question}
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className={`${styles.chevron} ${open === i ? styles.rotated : ""}`} />
                </button>
                <div className={`${styles.answer} ${open === i ? styles.answerOpen : ""}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
