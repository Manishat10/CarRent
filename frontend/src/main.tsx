import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { store, persistor } from "./store/index.ts";
import { PersistGate } from "redux-persist/integration/react";
import AppRoutes from "./components/routes.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import ErrorBoundary from "./pages/ErrorPage/ErrorBoundary.tsx";


createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <ErrorBoundary>
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </ErrorBoundary>
        </PersistGate>
    </Provider>
);
export const ApiEndPoint = "https://demodata-5qcb.onrender.com"