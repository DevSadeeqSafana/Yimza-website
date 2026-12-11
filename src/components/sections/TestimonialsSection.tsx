import styles from "./TestimonialsSection.module.css";

const testimonials = [
  {
    name: "Usman Salihu",
    role: "Final-year student",
    org: "Nile University of Nigeria",
    text: "The three-day Final-Year Guidance Webinar helped me understand how to prepare for my final year and approach the work ahead with more confidence.",
  },
  {
    name: "Aisha Ahmad",
    role: "Student",
    org: "Kebbi State University of Science and Technology, Aliero",
    text: "The sessions offered useful guidance for navigating final-year academic work. I appreciated having several days to engage with the topics.",
  },
  {
    name: "Khadija Sani Ali",
    role: "Student",
    org: "Philomath University, Maitama, Abuja",
    text: "The webinar covered practical points I can apply as I prepare for my final year. It was helpful to learn alongside students from across the region.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className={`section ${styles.testimonials}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">What participants say</span>
          <div className="gold-line center" />
          <h2 className="section-title" style={{ textAlign: "center" }}>
            Stories from people we&apos;ve <span>worked with</span>
          </h2>
          <p className={styles.note}>
            Reflections from university students who joined our three-day Final-Year Guidance Webinar, with participants mostly from North-Central and North-West Nigeria.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <article key={t.name} className={styles.card}>
              <p className={styles.text}>&ldquo;{t.text}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar} aria-hidden="true">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}, {t.org}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
