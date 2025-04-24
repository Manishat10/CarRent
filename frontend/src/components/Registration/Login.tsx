import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Input from "../../common/Input/Input.tsx";
import { Button } from "../Button.tsx";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const isNew = localStorage.getItem("accountCreated");
    if (isNew === "true") {
      toast.success("You have successfully created your account!");
      localStorage.removeItem("accountCreated");
    }
  }, []);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    if (email === storedUser.email && password === storedUser.password) {
      navigate("/mainpage");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-page bg-[#FFFBF3] flex flex-col items-center justify-center min-h-screen">
      <ToastContainer />
      <h1 className="text-[32px] font-semibold mb-4">Login</h1>
      <form onSubmit={handleLogin} className="w-[400px] p-8 bg-white shadow-md rounded">
        <Input
          type="email"
          name="email"
          value={email}
          onChange={(val) => setEmail(val)}
          placeholderText="Enter your email"
          labelText="Email"
          inputId="loginEmail"
          errors={error}
        />
        <Input
          type="password"
          name="password"
          value={password}
          onChange={(val) => setPassword(val)}
          placeholderText="Enter your password"
          labelText="Password"
          inputId="loginPassword"
          errors={error}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        <div className="mt-4 flex justify-between">
          <Button type="submit" variant={"primary-m"} className="w-full">Login</Button>
        </div>
      </form>
    </div>
  );
};

export default Login;
