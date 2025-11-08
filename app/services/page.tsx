import ServiceCard from '../../components/ServiceCard';

export default function ServicesPage() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-12 text-center">Our Services</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <ServiceCard title="Web Development" description="Custom websites & web apps." />
        <ServiceCard title="Cloud Solutions" description="Secure cloud infrastructure." />
        <ServiceCard title="IT Consulting" description="Expert IT guidance." />
      </div>
    </section>
  );
}
