import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Header from "../common/Header/Header";


const MainLayout = () => {
    const role = useSelector((state: RootState) => state.user.role);

    return (
        <>
            <main>
                <Header />
                <div className="pt-20 min-md:pt-26 max-md:pt-26 px-8 sm:px-6">
                    <Outlet />
                </div>
                <Footer role={role} />
            </main>
        </>
    );
};

export default MainLayout;
