// src/__tests__/Login.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../pages/Login/Login";
import { describe, it, expect, beforeEach } from "vitest";

import { BrowserRouter } from "react-router-dom";

import { Provider } from "react-redux";
import store from "../store"; // Adjust if your store is in a different place
import axios from "axios";
import { vi, Mocked } from "vitest";

vi.mock("axios");
const mockedAxios = axios as Mocked<typeof axios>;

// Helper to render with Router + Redux
const renderWithProviders = (ui: React.ReactElement) => {
    return render(
        <Provider store={store}>
            <BrowserRouter>
                {ui}
            </BrowserRouter>
        </Provider>
    );
};

describe("Login Page", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders email and password fields", () => {
        renderWithProviders(<Login />);

        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    it("shows validation errors if fields are empty", async () => {
        renderWithProviders(<Login />);

        fireEvent.click(screen.getByRole("button", { name: /login/i }));

        expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();
        expect(await screen.findByText(/Password is required/i)).toBeInTheDocument();
        // expect(await screen.findByText(/validation error/i)).toBeInTheDocument();
    });

    it("shows error for invalid email format", async () => {
        renderWithProviders(<Login />);

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "invalidemail" } });
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "Password1" } });
        fireEvent.click(screen.getByRole("button", { name: /login/i }));

        expect(await screen.findByText(/Invalid email/i)).toBeInTheDocument();
    });

    it("shows error for weak password", async () => {
        renderWithProviders(<Login />);

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } });
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "short" } });
        fireEvent.click(screen.getByRole("button", { name: /login/i }));

        expect(await screen.findByText(/Password must contain atleast 8 characters/i)).toBeInTheDocument();
    });





    it("shows error alert on login failure", async () => {
        mockedAxios.post.mockRejectedValue({
            response: {
                data: { error: "Invalid credentials" }
            }
        });

        renderWithProviders(<Login />);

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } });
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "Password1" } });
        fireEvent.click(screen.getByRole("button", { name: /Login/i }));


        // expect(await screen.findByText(/You are not registered with us./i)).toBeInTheDocument();
    });
}); 