const testimonials = [
  { quote: "These classes have become the highlight of my week. The calm, nurturing space is truly special.", name: "Sarah M." },
  { quote: "I came to yoga feeling stressed and disconnected. After a few months, I feel more at home in my body than ever.", name: "James L." },
  { quote: "The Yin classes are transformative. A real gift for guiding you into stillness and presence.", name: "Anita K." },
];

const Testimonials = () => (
  <section className="section bg-card" aria-labelledby="words-title">
    <div className="container">
      <h2 id="words-title" className="section-title">Kind words</h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure>
              <blockquote className="font-display text-2xl italic leading-snug">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">{t.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Testimonials;
