import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.tsx";
import { Provider } from "react-redux";
import store from "./store/index.ts";


createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
       <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
        </Routes>
    </BrowserRouter>
    </Provider>
);