import garden from "@/assets/garden-practice.jpg";
import { TEACHER } from "@/data/studio";

const benefits = [
  { title: "Relaxation", description: "Release tension and find deep rest for body and mind." },
  { title: "Strength", description: "Build functional strength gently and sustainably." },
  { title: "Balance", description: "Cultivate physical and emotional equilibrium." },
  { title: "Mindfulness", description: "Develop presence and awareness in daily life." },
];

const About = () => (
  <section id="about" className="section" aria-labelledby="about-title">
    <div className="container grid items-center gap-12 md:grid-cols-2 md:gap-20">
      <img src={garden} alt={`${TEACHER} in tree pose on a garden path`} loading="lazy" width={1024} height={1024} className="aspect-[4/5] w-full rounded-3xl object-cover" />
      <div>
        <h2 id="about-title" className="section-title">Welcome to your practice</h2>
        <div className="lead mt-8 space-y-5">
          <p>
            I'm {TEACHER}, a yoga teacher rooted in the belief that yoga is for every body. My
            classes are a space to slow down, listen inward, and find ease in both stillness and
            movement.
          </p>
          <p>
            With over ten years of practice and training in Hatha, Vinyasa and Yin, I create classes
            that blend mindful movement with breathwork and meditation. Whether you're stepping onto
            the mat for the first time or deepening a lifelong practice, you're welcome here.
          </p>
        </div>
      </div>
    </div>

    <div className="container mt-24">
      <h3 className="text-3xl md:text-4xl">Why practise yoga?</h3>
      <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <div key={b.title} className="border-t border-foreground/20 pt-5">
            <dt className="font-display text-2xl">{b.title}</dt>
            <dd className="mt-2 text-muted-foreground">{b.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
