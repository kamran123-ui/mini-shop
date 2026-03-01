
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { ThemeProvider } from "./Context/ThemeContext";
//Kya hai? - React 18+ mein naya method hai jo React app ko HTML element se attach karta hai.
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </Provider>
);

//ReactDOMKya hai? - Ye ek library hai jo React ko browser ke DOM (web page) se connect karti hai.
// Kyon use hota hai? - React sirf JavaScript code hai. ReactDOM use karke woh code actual HTML elements mein convert hota hai jo browser screen pe dikhta hai.

  /* (redux + contextWrap)
  Ab:
Redux data poori app me
Theme context bhi poori app me */