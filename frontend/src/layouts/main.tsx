import { Outlet } from "react-router-dom";
// import Header from "../common/Header/Header";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import { RootState } from "../store";

const MainLayout = () => {
    // const email = useSelector((state: RootState) => state.user.email);
    const role = useSelector((state: RootState) => state.user.role);
    // const username = useSelector((state: RootState) => state.user.username);

    return (
        <>
            <main>
                {/* <Header name={username} email={email} /> */}
                <Outlet />
                <Footer role={role} />
            </main>
        </>
    );
};

export default MainLayout;
