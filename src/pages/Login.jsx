import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setToken, setadmin, setuserName } from "../utils/common";

import { apiFetch } from "../Api/Sql/Apisqlservice";
import { API } from "../Api/Sql/ApiConstant";
import image from "../Assets/teenage.jpg";
import usetitle from "../hooks/usetitle";

export default function Login() {
  usetitle("Book_Store application - Login page ");
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const token = await apiFetch(API.LOGIN, {
        method: "POST",
        body: form,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      setToken(typeof token === "string" ? token : token?.accesstoken || "");
      setuserName(form.username);
      if (form.username === "Admin" && form.password === "admin") {
        setadmin();
        nav("/admin");
      } else {
        nav("/home");
      }
    } catch (err) {
      alert(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[100vh] grid grid-cols-2 max-lg:grid-cols-1">
      <div className=" flex justify-center items-center max-lg:hidden">
        <img
          src={image}
          className="h-[98vh] w-[49vw] rounded-xl clip-path-circle  object-cover"
          alt=""
        />
      </div>
      <div className="flex flex-col bg-white justify-center items-center max-lg:h-[100vh] max-lg:w-full ">
        <div className="w-96 h-96 ">
          <h1 className="text-2xl font-semibold mb-4">Welcome back</h1>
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
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <p className="text-sm mt-3">
            No account?{" "}
            <Link className="text-blue-600" to="/signup">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
