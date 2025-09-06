import { useState, useEffect } from "react";
import { getusername } from "../utils/common";
import { apiService } from "../Api/Mongodb/Apiservice";
import Card from "../Components/UI_Components/Card";
import usetitle from "../hooks/usetitle";

const Paymenthistory = () => {
  usetitle("Book_Store application - About page ");
  const [display, setdisplay] = useState([]);
  useEffect(() => {
    const datafetch = async () => {
      const username = getusername();
      const data = await apiService(`/${username}`, { method: "get" });
      setdisplay(data.data);
    };
    console.log(display?.Products?.map((book) => book));
    datafetch();
  }, []);
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="min-h-screen bg-gray-50 py-10 px-6">
        <h1 className="text-3xl font-bold mb-6 text-center">
          🛒 Your Payment History
        </h1>

        <div className="grid gap-6 max-w-3xl mx-auto">
          {display?.Products?.map((book) => (
            <Card book={book} itemNumber={3} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Paymenthistory;
