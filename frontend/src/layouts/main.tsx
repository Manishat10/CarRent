import { Outlet } from "react-router-dom";
// import Header from "../common/Header/Header";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Header from "../common/Header/Header";

const MainLayout = () => {
    const role = useSelector((state: RootState) => state.user.role);

    return (
        <>
            <main>
                <Header/>
                <Outlet />
                <Footer role={role} />
            </main>
        </>
    );
};

export default MainLayout;
