import Hero from "../components/Hero";
import Card from "../components/Card";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-16">
      <Hero />
      <section className="grid md:grid-cols-3 gap-6 mt-12 md:mt-16">
        <Card
          num="01"
          title="Task Board"
          description="Organize assignments by class and due date."
        />
        <Card
          num="02"
          title="Smart Notes"
          description="Turn class notes into quick review summaries."
        />
        <Card
          num="03"
          title="Weekly Insights"
          description="See what you finished and what's left."
        />
      </section>
    </main>
  );
}