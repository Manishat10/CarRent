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
                <div className="min-md:pt-20 max-md:pt-20 sm:px-6 px-10">
                    <Outlet />
                </div>
                <Footer role={role} />
            </main>
        </>
    );
};

export default MainLayout;
