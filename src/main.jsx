import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import css from "./styles/global.js";

const style = document.createElement("style");
style.innerHTML = css;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);