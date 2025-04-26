import { useDispatch } from "react-redux";

function Logout() {
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch({ type: "RESET_STORE" });
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = "/login";
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
}

export default Logout;
