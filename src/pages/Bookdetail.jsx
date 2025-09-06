import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { API } from "../Api/Sql/ApiConstant";
import { apiFetch } from "../Api/Sql/Apisqlservice";
import usetitle from "../hooks/usetitle";
import Card from "../Components/UI_Components/Card";

const Bookdetail = () => {
  usetitle("Book_Store application - BookInfo page ");
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await apiFetch(API.GET_BOOK(id), {
          method: "GET",
          auth: true,
        });
        setBook(data[0]);
      } catch (err) {
        alert(err.message || "Update failed");
      }
      setLoading(false);
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-gray-500">Loading book info...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-red-500">Book not found</p>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <Card
        book={book}
        itemNumber={6}
        style={"flex flex-col"}
        imagestyle={"w-full h-96 object-cover rounded-xl mb-4"}
      />
    </main>
  );
};

export default Bookdetail;
