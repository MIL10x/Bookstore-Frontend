import usetitle from "../hooks/usetitle";

const About = () => {
  usetitle("Book_Store application - About page ");
  return (
    <main className="container-narrow py-10 space-y-10">
      <section className="card text-center space-y-4">
        <h1 className="text-3xl font-bold">About Our Book Store</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our Book Store Management application is designed to make it easier
          for readers and administrators to explore, organize, and manage books.
          We believe that books open doors to knowledge, and we’re here to
          connect readers with their favorites in the simplest way possible.
        </p>
      </section>

      <section
        className="flex md:flex-cols gap-6 w-full justify-center items-center
      "
      >
        <div className="w-96">
          <h2 className="text-xl  font-semibold mb-2">📖 Our Mission</h2>
          <p className="text-gray-600">
            To provide an efficient, user-friendly platform where book lovers
            can easily browse collections and where administrators can
            conveniently manage inventory.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">🚀 What We Offer</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Simple book management tools (add, update, delete)</li>
            <li>JWT-secured authentication for safe access</li>
            <li>Clean and modern user interface</li>
            <li>Search and filter options for quick browsing</li>
          </ul>
        </div>
      </section>

      <section className="card text-center space-y-2">
        <h2 className="text-2xl font-semibold">Get in Touch</h2>
        <p className="text-gray-600">
          Have questions, feedback, or need support? We’d love to hear from you!
        </p>
        <p className="font-medium">📧 contact@bookstore.com</p>
      </section>
    </main>
  );
};

export default About;
