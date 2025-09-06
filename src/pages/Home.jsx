import { Link } from "react-router-dom";
import { useRef } from "react";
import usetitle from "../hooks/usetitle";

const Home = () => {
  const inputRef = useRef();
  usetitle("Book_Store application - Home page ");

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <main className="container-narrow py-10 space-y-16">
      <section className=" flex flex-col items-center gap-2 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Welcome to <span className="text-indigo-600">Book Store</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover thousands of books across genres, from timeless classics to
          the latest bestsellers. Your next great read is just a click away.
        </p>
        <Link
          to="/books"
          className="btn btn-primary px-8 py-3 w-fit  text-lg rounded-2xl"
        >
          Browse Books
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Why Choose Our Book Store?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">📚 Huge Collection</h3>
            <p className="text-gray-600">
              Explore books from different categories, authors, and publishing
              houses.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">⚡ Easy Management</h3>
            <p className="text-gray-600">
              Add, update, or delete books effortlessly with our management
              tools.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">🔒 Secure Access</h3>
            <p className="text-gray-600">
              Login and signup powered by JWT for safe and secure access.
            </p>
          </div>
        </div>
      </section>

      <section className=" flex flex-col items-center gap-2 card text-center space-y-3">
        <h2 className="text-2xl font-semibold">About Us</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our mission is to connect readers with their favorite books in the
          easiest and most enjoyable way possible. Whether you're a casual
          reader or a bookworm, our store is designed for you.
        </p>
        <Link to="/books" className="btn w-fit mt-4">
          Start Exploring
        </Link>
      </section>
    </main>
  );
};

export default Home;
