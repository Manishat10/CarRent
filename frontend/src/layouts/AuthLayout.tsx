import { Outlet } from "react-router-dom";
import image from "../assets/side-picture.png";

const AuthLayout = () => {
    return (
        <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2">
                <img
                    src={image}
                    alt="Side visual"
                    className="md:block object-cover hidden h-screen fixed md:w-1/2"
                />
            </div>
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
};

export default AuthLayout;
