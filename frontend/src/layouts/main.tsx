import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Header from "../common/Header/Header";
import ErrorPage from "../pages/ErrorPage/ErrorPage";

const MainLayout = () => {
  const role = useSelector((state: RootState) => state.user.role);
  const location = useLocation();
  
  const headerPage = {
    Admin: "/admin",
    Support: "/support",
    Client: "/",
    Visitor:"/"
  };

  const showHeader =
    (role === "Admin" && location.pathname === headerPage.Admin) ||
    (role === "Support" && location.pathname === headerPage.Support) ||
    (role === "Client" && location.pathname === headerPage.Client) ||
    (role === "Visitor" && location.pathname === headerPage.Visitor);

  if (!showHeader) {
    return <ErrorPage />;
  }

  return (
    <>
      <main>
        {showHeader && <Header />}
        <div className="pt-20 min-md:pt-26 max-md:pt-26 px-8 sm:px-6">
          <Outlet />
        </div>
        <Footer role={role} />
      </main>
    </>
  );
};

export default MainLayout;
