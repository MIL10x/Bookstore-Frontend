import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "../layout/AppLayout";

import {
  About,
  BookDashboard,
  Bookdetail,
  Books,
  Cart,
  Editprofile,
  Home,
  Login,
  Payment,
  Paymenthistory,
  Signup,
} from "../pages/index.jsx";
Paymenthistory;

import Privateroutes from "./Privateroutes.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* withoutAuthToken */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* WithAuthToken */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route
          path="/admin"
          element={
            <Privateroutes>
              <BookDashboard />
            </Privateroutes>
          }
        />
        <Route
          path="/home"
          element={
            <Privateroutes>
              <Home />
            </Privateroutes>
          }
        />
        <Route
          path="/books"
          element={
            <Privateroutes>
              <Books />
            </Privateroutes>
          }
        />
        <Route
          path="/cart"
          element={
            <Privateroutes>
              <Cart />
            </Privateroutes>
          }
        />
        <Route
          path="/payment"
          element={
            <Privateroutes>
              <Payment />
            </Privateroutes>
          }
        />
        <Route
          path="/about"
          element={
            <Privateroutes>
              <About />
            </Privateroutes>
          }
        />
        <Route
          path="/editprofile"
          element={
            <Privateroutes>
              <Editprofile />
            </Privateroutes>
          }
        />
        <Route
          path="books/:id"
          element={
            <Privateroutes>
              <Bookdetail />
            </Privateroutes>
          }
        />
        <Route
          path="/payementsuccess"
          element={
            <Privateroutes>
              <div>Order successfully</div>
            </Privateroutes>
          }
        />
        <Route
          path="/paymenthistory"
          element={
            <Privateroutes>
              <Paymenthistory />
            </Privateroutes>
          }
        />
      </Route>
      <Route
        path="*"
        element={<div className="container py-10">Not Found</div>}
      />
    </Routes>
  );
}
