import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getusername } from "../utils/common";
import { apiService } from "../Api/Mongodb/Apiservice";
import Card from "../Components/UI_Components/Card";
import usetitle from "../hooks/usetitle";

const Cart = () => {
  usetitle("Book_Store application - Cart page ");
  const [display, setdisplay] = useState([]);
  const [datafound, setdatafound] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    const datafetch = async () => {
      const username = getusername();
      const data = await apiService(`/${username}`, { method: "get" });
      setdisplay(data.data);
    };

    datafetch();
  }, [display]);

  if (!display || display.length === 0) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-gray-500">0 data in cart</p>
      </div>
    );
  }

  const handleCheckout = () => {
    if (display.cart.length == 0) {
      setdatafound("no data found");
      setTimeout(() => {
        setdatafound("");
      }, 800);
    } else {
      nav("/payment");
    }
  };

  const handleremovfromcart = async (ID) => {
    const username = getusername();
    const res = await apiService(`/removecart/${username}`, {
      method: "patch",
      data: {
        id: ID,
      },
    });

    if (res.status == 200) {
      console.log("data removed successfully");
    }
  };

  // console.log(display.cart.map((book) => book));
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="min-h-screen bg-gray-50 py-10 px-6">
        <h1 className="text-3xl font-bold mb-6 text-center">🛒 Your Cart</h1>

        <div className="grid gap-6 max-w-3xl mx-auto">
          {display.cart.map((book) => (
            <Card
              book={book}
              itemNumber={3}
              buttonWorkById={handleremovfromcart}
            />
          ))}
          {datafound && <p className="text-red-500">{datafound}</p>}
          <button
            onClick={() => handleCheckout()}
            className="px-4 py-2 btn-primary text-white rounded-lg hover:bg--600 transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </main>
  );
};

export default Cart;
