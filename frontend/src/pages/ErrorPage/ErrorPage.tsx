// src/pages/ErrorPage.tsx
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";

export default function ErrorPage() {
    const navigate = useNavigate();
    const errorPath = window.location.pathname;

    const validRoutes = [
        "/",
        "/login",
        "/registration",
        "/support",
        "/admin",
        "/mybooking",
    ];
    const is404 = !validRoutes.includes(errorPath);

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    {is404 ? "Page Not Found" : "Oops!"}
                </h1>

                <p className="text-lg text-gray-600 mb-8">
                    {is404
                        ? "The page you're looking for doesn't exist or has been moved."
                        : "Something went wrong. Please try again."}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        variant="primary-s"
                        className=""
                        onClick={() => navigate(-1)} // Go back to the previous page
                    >
            Go Back
                    </Button>
                    <Button
                        variant="primary-s"
                        className="bg-transparent text-black border border-black hover:bg-black hover:text-white"
                        onClick={() => window.location.reload()}
                    >
            Refresh
                    </Button>
                </div>

            </div>
        </div>
    );
}
