import { Outlet } from "react-router-dom";

const Main_layout = () => {
    return (
        <div className="">
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default Main_layout;
