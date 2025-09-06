import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  clearadmin,
  clearToken,
  getAdmin,
  clearusername,
  isAuthed,
  getusername,
} from "../utils/common";
import { HiShoppingCart } from "react-icons/hi";
import { useEffect, useRef, useState } from "react";
// import ButtonSecondary from "../Components/UI_Components/ButtonSecondary";
import { useClickOutside } from "react-haiku";
import { apiService } from "../Api/Mongodb/Apiservice";

export default function Header() {
  const nav = useNavigate();
  const location = useLocation();
  const authed = isAuthed();
  const adminrole = getAdmin();
  const username = getusername();
  const [profilepopup, setprofilepopup] = useState(false);
  const searchref = useRef();
  const Popref = useRef(null);
  const [userdata, setuserdata] = useState({});

  const handleClickOutside = () => setprofilepopup(false);

  useClickOutside(Popref, handleClickOutside);

  const handleLogout = () => {
    clearToken();
    clearadmin();
    clearusername();
    nav("/login");
  };

  const load = async () => {
    const username = getusername();
    const data = await apiService(`/${username}`, { method: "get" });
    setuserdata(data.data);
  };

  useEffect(() => {
    load();
  }, [userdata?.cart]);

  const handlesearch = () => {
    const passdata = searchref.current?.value?.trim();

    if (!passdata) return;

    nav(`/books?q=${passdata}`);
  };

  return (
    <header className="bg-white border-b">
      <div className="container py-4 flex items-center justify-between">
        {adminrole ? (
          <Link to="/admin" className="text-xl font-semibold">
            📚 Bookstore
          </Link>
        ) : (
          <Link to="/" className="text-xl font-semibold">
            📚 Bookstore
          </Link>
        )}
        {!adminrole && (
          <div className="flex gap-2 text-lg ">
            <NavLink
              to={"/books"}
              className={`${
                location.pathname === "/books" ? " text-blue-500" : ""
              }`}
            >
              Books
            </NavLink>
            {/* <NavLink
              to={"/cart"}
              className={`${
                location.pathname === "/cart" ? " text-blue-500" : ""
              }`}
            >
              Cart
            </NavLink> */}
            <NavLink
              to={"/about"}
              className={`${
                location.pathname === "/about" ? " text-blue-500" : ""
              }`}
            >
              About
            </NavLink>
          </div>
        )}
        <nav className="flex items-center gap-3">
          {adminrole && authed ? (
            <Link className="btn-secondary" to="/admin">
              Dashboard
            </Link>
          ) : (
            ""
          )}
          {authed && !adminrole ? (
            <>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="outline-none border-2 rounded-xl p-1 "
                  name=""
                  id=""
                  ref={searchref}
                />
                {/* <ButtonSecondary> */}
                <button onClick={handlesearch} className="btn-primary">
                  search
                </button>
                {/* </ButtonSecondary> */}
              </div>
              <NavLink to={"/cart"}>
                <div className=" relative">
                  <HiShoppingCart className="h-10 w-10 text-blue-600" />
                  <p className="absolute bg-black top-0 right-0 p-1 text-white rounded-full font-bold text-sm">
                    {userdata?.cart?.length}
                  </p>
                </div>
              </NavLink>
              <button
                ref={Popref}
                onClick={() => setprofilepopup(!profilepopup)}
                className="relative"
              >
                <img
                  src={userdata.ProfilePhoto}
                  className="h-10 w-10 rounded-full"
                  alt=""
                />
                {profilepopup && (
                  <div className=" absolute top-14 bg-gray-200 -left-10 shadow-xl flex h-32 flex-col gap-3 w-36 rounded-xl p-2  ">
                    <p className="hover:text-blue-500">{username}</p>
                    <NavLink
                      to={"/editprofile"}
                      className="hover:text-blue-500"
                    >
                      edit Profile
                    </NavLink>
                    <NavLink
                      to={"/paymenthistory"}
                      className="hover:text-blue-500"
                    >
                      Payment History
                    </NavLink>

                    <span
                      role="button"
                      onClick={handleLogout}
                      className="btn-primary"
                    >
                      Logout
                    </span>
                  </div>
                )}
              </button>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-primary">
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
