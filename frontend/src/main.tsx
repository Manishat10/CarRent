import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.tsx";
import Login from "./pages/Login/Login.tsx";

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
       <BrowserRouter>
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<App />} />
        </Routes>
    </BrowserRouter>
    </Provider>
);