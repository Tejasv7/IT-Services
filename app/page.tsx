import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';

export default function Page() {
  return (
    <>
      <Hero />
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <ServiceCard title="Web Development" description="Custom websites and web apps." />
          <ServiceCard title="Cloud Solutions" description="Secure cloud infrastructure." />
          <ServiceCard title="IT Consulting" description="Expert IT guidance." />
        </div>
      </section>
    </>
  );
}
