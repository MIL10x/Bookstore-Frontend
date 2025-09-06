import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../Api/Sql/Apisqlservice.js";
import { API } from "../Api/Sql/ApiConstant.js";
import image from "../Assets/book1.jpg";
import { apiService } from "../Api/Mongodb/Apiservice";
import usetitle from "../hooks/usetitle.jsx";

export default function Signup() {
  usetitle("Book_Store application - Signup page ");
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setOk("");
    setLoading(true);
    try {
      ///sql
      const res1 = await apiFetch(API.SIGNUP, { method: "POST", body: form });

      // /mongodb

      const res2 = await apiService("/", {
        method: "post",
        data: {
          name: form.username,
          mailid: form.email,
        },
      });

      setTimeout(() => nav("/login"), 800);
    } catch (err) {
      setError(err.message || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" h-[100vh] grid grid-cols-2 max-lg:grid-cols-1 ">
      <div className=" flex justify-center items-center max-lg:hidden">
        <img src={image} className="h-[98vh] w-[49vw] rounded-xl" alt="" />
      </div>
      <div className="flex flex-col bg-white justify-center items-center max-lg:h-[100vh] max-lg:w-full ">
        <div className=" w-96 h-96 ">
          <h1 className="text-2xl font-semibold mb-4">Create your account</h1>
          <form onSubmit={onSubmit} className="space-y-3">
            <div>
              <label className="block mb-1 text-sm">Username</label>
              <input
                className="input"
                name="username"
                value={form.username}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">Email</label>
              <input
                className="input"
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">Password</label>
              <input
                className="input"
                type="password"
                name="password"
                value={form.password}
                onChange={onChange}
                required
              />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            {ok && <p className="text-green-600 text-sm">{ok}</p>}
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? "Creating..." : "Sign up"}
            </button>
          </form>
          <p className="text-sm mt-3">
            Already have an account?{" "}
            <Link className="text-blue-600" to="/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
