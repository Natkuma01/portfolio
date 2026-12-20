import React from "react";
import ReactDOM from "react-dom/client";
import Notebook from "./components/Notebook";
import "./styles/notebook.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Notebook />
  </React.StrictMode>,
);
