import { createContext, useContext, useState } from "react";
import { User } from "../types/Profile/user";

type AuthContextType = {
    user: User | null;
    setUser: (user: User) => void;
    token: string | null;

};

const AuthContext = createContext<AuthContextType>({
    user: null,
    setUser: () => { },
    token: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token] = useState(localStorage.getItem("token"));

    return (
        <AuthContext.Provider value={{ user, setUser, token }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);