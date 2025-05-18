import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../common/Header/Header";

const MainLayout = () => {
    return (
        <>
            <main className="">
                <Header />
                <div className="pt-20 min-md:pt-26 max-md:pt-26 px-2 sm:px-6">
                    <Outlet />
                </div>
                <Footer />
            </main>
        </>
    );
};

export default MainLayout;
