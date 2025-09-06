import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getusername } from "../utils/common";
import { apiService } from "../Api/Mongodb/Apiservice";
import usetitle from "../hooks/usetitle";

const Payment = () => {
  usetitle("Book_Store application - About page ");
  const [userdata, setuserdata] = useState();
  const [loading, setloading] = useState(false);

  const nav = useNavigate();

  const load = async () => {
    const usname = getusername();
    setloading(true);
    const data = await apiService(`/${usname}`, { method: "get" });
    setuserdata(data.data);
    setloading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const total = userdata?.cart?.reduce((sum, item) => sum + item.rate, 0) || 0;

  const handlepayment = async () => {
    const data = await apiService(`/product/${userdata._id}`, {
      method: "patch",
      data: userdata.cart,
    });
    if (data.status == 200) {
      setTimeout(() => {
        nav("/payementsuccess");
      }, 3000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
          <h1 className="text-2xl font-bold mb-6 text-center">Payment Page</h1>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">🛒 Order Summary</h2>
            <ul className="divide-y divide-gray-200">
              {[1, 2, 3].map((i) => (
                <li key={i} className="flex justify-between py-2 animate-pulse">
                  <div className="w-24 h-4 bg-gray-300 rounded"></div>
                  <div className="w-12 h-4 bg-gray-300 rounded"></div>
                </li>
              ))}
            </ul>
            <div className="flex justify-between mt-3 font-bold text-lg animate-pulse">
              <div className="w-16 h-4 bg-gray-300 rounded"></div>
              <div className="w-12 h-4 bg-gray-300 rounded"></div>
            </div>
          </div>

          <div className="h-10 w-full bg-gray-300 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!userdata) {
    return <p>No user data found</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Payment Page</h1>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">🛒 Order Summary</h2>
          <ul className="divide-y divide-gray-200">
            {userdata?.cart?.map((item) => (
              <li key={item.id} className="flex justify-between py-2">
                <span>{item.title}</span>
                <span>₹{item.rate}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between mt-3 font-bold text-lg">
            <span>Total</span>
            <p>{total}</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">📋 Billing Information</h2>
        </div>
        <div className="mb-6">
          <p>Cash on delivery</p>
        </div>

        <button
          onClick={handlepayment}
          className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700"
        >
          {total}
        </button>
      </div>
    </div>
  );
};

export default Payment;
