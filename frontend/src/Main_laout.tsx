import { Outlet } from "react-router-dom";

const MainLayout = () => {
    return (
        <div className="p-4">
            <header className="mb-4">
                <h1 className="text-2xl font-bold">App Header</h1>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
