// main.tsx or index.tsx

import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { store, persistor } from "./store";
import { PersistGate } from "redux-persist/integration/react";
import AppRoutes from "./components/routes";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "./pages/ErrorPage/ErrorBoundary";

const container = document.getElementById("root");

if (!container?.dataset.reactRootCreated) {
    const root = createRoot(container!);
    container!.dataset.reactRootCreated = "true";

    root.render(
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
}

export const backedURL = "https://api-gateway-run8-2-team5-node-prod.development.krci-dev.cloudmentor.academy/api";