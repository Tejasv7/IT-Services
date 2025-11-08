export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>
      <form className="bg-white shadow-md rounded-xl p-8 space-y-6">
        <input type="text" placeholder="Full Name" className="w-full border p-3 rounded-lg" />
        <input type="email" placeholder="Email" className="w-full border p-3 rounded-lg" />
        <textarea placeholder="Message" className="w-full border p-3 rounded-lg"></textarea>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </section>
  );
}
