import { useEffect, useState } from "react";
import { API } from "../Api/Sql/ApiConstant";
import { getusername } from "../utils/common";
import { apiFetch } from "../Api/Sql/Apisqlservice";
import { useSearchParams } from "react-router-dom";
import { apiService } from "../Api/Mongodb/Apiservice";
import usetitle from "../hooks/usetitle";
import Card from "../Components/UI_Components/Card";

export default function Books() {
  usetitle("Book_Store application - BookList page ");
  const [books, setBooks] = useState([]);
  const [filterbooks, setFilterBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [objid, setObjid] = useState();
  const [ratingFilter, setRatingFilter] = useState(""); 
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await apiFetch(API.BOOKS, { auth: true });
        const booksData = Array.isArray(data) ? data : [];
        setBooks(booksData);
        setFilterBooks(booksData);
      } catch (err) {
        setError(err.message || "Failed to load books");
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  useEffect(() => {
    let filtered = books;
    if (query) {
      filtered = filtered.filter((book) =>
        book.title.toLowerCase().includes(query.toLowerCase())
      );
    }
    if (ratingFilter) {
      filtered = filtered.filter(
        (book) => Number(book.rate) >= Number(ratingFilter)
      );
    }

    setFilterBooks(filtered);
  }, [query, ratingFilter, books]);

  const userdetail = async () => {
    const username = getusername();
    const res = await apiService(`/${username}`, { method: "get" });
    setObjid(res.data._id);
  };

  useEffect(() => {
    userdetail();
  }, []);

  const handleAddToCart = async (book) => {
    await apiService(`/addcart/${objid}`, {
      method: "patch",
      data: book,
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-gray-500">Loading books...</p>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">📚 Book List</h1>

      <div className="flex justify-center gap-4 mb-6">
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="border px-3 py-2 rounded-md"
        >
          <option value="">Rate Filter</option>
          <option value="1">💰 1 & above</option>
          <option value="2">💰 2 & above</option>
          <option value="3">💰 3 & above</option>
          <option value="4">💰 4 & above</option>
          <option value="5">💰 5 only</option>
        </select>
      </div>

      {filterbooks.length === 0 ? (
        <p className="text-center text-gray-600">No books found.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filterbooks.map((book, index) => (
            <Card
              key={index}
              book={book}
              itemNumber={4}
              style={"flex flex-col"}
              buttonWorkObject={handleAddToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}
