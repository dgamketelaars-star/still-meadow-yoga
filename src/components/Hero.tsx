import meadow from "@/assets/misty-meadow.jpg";

const Hero = () => (
  <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
    <img src={meadow} alt="" width={1920} height={1080} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(38_33%_96%/0.82),hsl(38_33%_96%/0.45)_70%)]" aria-hidden="true" />
    <div className="container relative z-10 py-32 text-center">
      <h1 className="rise font-display text-6xl font-normal leading-[1.02] md:text-8xl">Find your balance</h1>
      <p className="rise lead mx-auto mt-6 max-w-xl text-foreground/80 [animation-delay:120ms] md:text-xl">
        Slow down. Breathe deeply. Reconnect with yourself through the gentle practice of yoga.
      </p>
      <div className="rise mt-10 flex flex-col items-center justify-center gap-3 [animation-delay:240ms] sm:flex-row">
        <a href="#schedule" className="btn-primary w-full sm:w-auto">See this week's classes</a>
        <a href="#classes" className="btn-outline w-full bg-background/40 sm:w-auto">Which class suits me?</a>
      </div>
    </div>
  </section>
);

export default Hero;
