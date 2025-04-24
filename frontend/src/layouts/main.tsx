import { Outlet } from "react-router-dom";
import Header from "../pages/Header/Header";
import Footer from "../components/Footer";

const MainLayout = ({ role = "Visitor" }: { role?: string }) => {

    // to be changed
    const username = localStorage.getItem("name");
    const useremail = localStorage.getItem("email");
    return (
        <>
            <main>
                <Header name={username} email={useremail} />
                <Outlet />
                <Footer role={role} />
            </main>
        </>
    );
};

export default MainLayout;
