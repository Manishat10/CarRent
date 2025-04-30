import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Registration from "../pages/Registration/Registration";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../store";

// Mock axios
vi.mock("axios");

// Mock react-router-dom hooks
const mockNavigate = vi.fn();
vi.mock("react-router-dom", () => ({
    ...vi.importActual("react-router-dom"),
    useNavigate: () => mockNavigate,
    Link: vi.fn().mockImplementation(({ children }) => children),
}));

// Mock react-redux hooks
const mockUseSelector = vi.fn();
vi.mock("react-redux", () => ({
    useSelector: mockUseSelector,
    useDispatch: vi.fn(() => vi.fn()),
    Provider: ({ children }: { children: React.ReactNode }) => children,
}));

describe("Registration Component", () => {
    const mockUser = {
        isAuth: false,
        role: "",
    };

    beforeEach(() => {
        mockUseSelector.mockImplementation((callback) => {
            return callback({ user: mockUser });
        });
        vi.clearAllMocks();
    });

    const renderComponent = () => {
        return render(
            <Provider store={store}>
                <BrowserRouter>
                    <Registration />
                </BrowserRouter>
            </Provider>
        );
    };

    it("shows validation errors when fields are empty", async () => {
        renderComponent();
        const registerButton = screen.getByRole("button", { name: "Register" });
        await userEvent.click(registerButton);

        expect(await screen.findByText("Name is required")).toBeInTheDocument();
        expect(screen.getByText("Surname is required")).toBeInTheDocument();
        expect(screen.getByText("Email is required")).toBeInTheDocument();
        expect(screen.getByText("Password is required")).toBeInTheDocument();
    });

    it("validates email format", async () => {
        renderComponent();
        const emailInput = screen.getByLabelText("Email");
        await userEvent.type(emailInput, "invalid-email");
        fireEvent.blur(emailInput);

        expect(await screen.findByText("The email is invalid")).toBeInTheDocument();
    });

    it("validates password requirements", async () => {
        renderComponent();
        const passwordInput = screen.getByLabelText("Password");

        // Test too short password
        await userEvent.type(passwordInput, "short");
        fireEvent.blur(passwordInput);
        expect(await screen.findByText("Password must be at least 8 characters long")).toBeInTheDocument();

        // Test missing requirements
        await userEvent.clear(passwordInput);
        await userEvent.type(passwordInput, "nouppercase1!");
        fireEvent.blur(passwordInput);
        expect(await screen.findByText(/one capital letter/)).toBeInTheDocument();
    });

    it("redirects authenticated users", async () => {
        mockUseSelector.mockImplementation((callback) => {
            return callback({ user: { isAuth: true, role: "Admin" } });
        });

        render(
            <Provider store={store}>
                <MemoryRouter>
                    <Registration />
                </MemoryRouter>
            </Provider>
        );

        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith("/admin");
        });
    });
});