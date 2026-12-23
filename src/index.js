import React from "react";
import ReactDOM from "react-dom/client";
import Aboutpage from "./pages/About";
import Statemanagement from "./pages/Statemanagement";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Aboutpage></Aboutpage>
    <Statemanagement></Statemanagement>
  </React.StrictMode>,
);
