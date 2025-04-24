import { Outlet } from "react-router";

// AuthLayout.tsx (correct implementation)
const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
