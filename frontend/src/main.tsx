import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { store, persistor } from "./store/index.ts";
import { PersistGate } from "redux-persist/integration/react";
import AppRoutes from "./components/routes.tsx";
import { BrowserRouter } from "react-router-dom";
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

export const ApiEndPoint = "https://demodata-5qcb.onrender.com";

export const ApiEndPointURL = "https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev";