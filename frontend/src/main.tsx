import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Login/Login.tsx";
import { Provider } from "react-redux";
import { store, persistor } from "./store/index.ts";
import { PersistGate } from "redux-persist/integration/react";
import Registration from "./pages/Registration/Registration.tsx";
import Support from "./pages/dummy pages/Support.tsx";
import Admin from "./pages/dummy pages/Admin.tsx";
import AuthLayout from "./components/login_layout.tsx";
import MainLayout from "./layouts/main.tsx";
import Booking_Status from "./pages/Booking_Status.tsx";
import MainPage from "./pages/MainPage.tsx";
import ErrorPage from "./pages/ErrorPage/ErrorPage.tsx";
import ErrorBoundary from "./pages/ErrorPage/ErrorBoundary.tsx";

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <ErrorBoundary>
            <BrowserRouter>
                <Routes>
                    <Route element={<AuthLayout />} errorElement={<ErrorPage />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/registration" element={<Registration />} />
                    </Route>
                    <Route element={<MainLayout />} errorElement={<ErrorPage />}>
                        <Route path="/" element={<MainPage />} />
                        <Route path="/support" element={<Support />} />
                        <Route path="/admin" element={<Admin />} />
                        <Route path="/mybooking" element={<Booking_Status />} />
                    </Route>
                    <Route path="*" element={<ErrorPage />} />
                </Routes>
            </BrowserRouter>
            </ErrorBoundary>
        </PersistGate>
    </Provider>
);