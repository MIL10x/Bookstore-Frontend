import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes";
import "./index.css";
import { Cartprovoider } from "./Context/itemcontext";
import { Provider } from "react-redux";
import store from "./store/authtokenstore.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Provider store={store}>
        <Cartprovoider>
          <AppRoutes />
        </Cartprovoider>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);
