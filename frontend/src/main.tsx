import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.tsx";
import Login from "./pages/Login/Login.tsx";
import { Provider } from "react-redux";
import store from "./store/index.ts";


import Registration from "./pages/Registration/Registration.tsx";
import Support from "./pages/dummy pages/Support.tsx";
import Admin from "./pages/dummy pages/Admin.tsx";
import AuthLayout from "./components/login_layout.tsx";
import Main_layout from "./Main_layout.tsx";
import Booking_Status from "./pages/Booking_Status.tsx";

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <BrowserRouter>


            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/registration" element={<Registration />} /> 
                     {/* // couses problem->renders both when registration is called   */}
                </Route>
                {/* <Route path="/registration" element={<Registration />} /> */}
                <Route element={<Main_layout />}>
                    <Route path="/" element={<App />} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/mybooking" element={<Booking_Status />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </Provider>
);



