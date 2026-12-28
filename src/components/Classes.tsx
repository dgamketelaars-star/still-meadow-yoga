import { classTypes } from "@/data/studio";

const Classes = () => (
  <section id="classes" className="section bg-card" aria-labelledby="classes-title">
    <div className="container grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <div>
        <h2 id="classes-title" className="section-title">Classes</h2>
        <p className="lead mt-6 max-w-sm">
          Find the practice that feels right for you. Classes are small, so there's room for
          personal guidance. Mats and props are provided.
        </p>
      </div>
      <ul className="divide-y divide-foreground/15 border-y border-foreground/15">
        {classTypes.map((c) => (
          <li key={c.title} className="py-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-3xl">{c.title}</h3>
              <p className="text-sm font-semibold text-primary">
                {c.level} · {c.length}
              </p>
            </div>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{c.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Classes;
