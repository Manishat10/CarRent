import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.tsx";
import Login from "./pages/Login/Login.tsx";
import { Provider } from "react-redux";
import store from "./store/index.ts";


import Registration from "./pages/Registration/Registration.tsx";

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/registration" element={<Registration />} />
                <Route path="/" element={<App />} />
            </Routes>
        </BrowserRouter>
    </Provider>
);