import React from "react";
import ReactDOM from "react-dom/client";
import App from "./context/App";
import { ProductProvider } from "./context/ProductContext";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProductProvider>
      <App />
    </ProductProvider>
  </React.StrictMode>
);
