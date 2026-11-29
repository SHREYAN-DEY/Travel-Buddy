import { createContext, useState, useContext, useMemo, useCallback, useEffect } from "react";
import { authAPI } from "../services/api";
import { Currency } from "lucide-react";


const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            const token = localStorage.getItem("wander_token");
            const storedUser = localStorage.getItem("wander_user");

            try {
                if (token) {
                    if (storedUser) {
                        setUser(JSON.parse(storedUser));
                    }

                    const { data } = await authAPI.getMe();
                    setUser(data.user);
                    localStorage.setItem("wander_user", JSON.stringify(data.user));
                }
            } catch (error) {
                console.error("Session Integrity Compromised", error);

            }

            setLoading(false);
        };

        const syncAuth = (e) => {
            if (e.key === "wander_token" && !e.newValue) {
                setUser(null);
                window.location.href = "/login";
            }
        };

        window.addEventListener("storage", syncAuth);
        initializeAuth();

        return () => window.removeEventListener("storage", syncAuth);
    }, []);

    // Login User
    const handleLogin = useCallback(async (email, password) => {
        const { data } = await authAPI.login({ email, password });
        localStorage.setItem("wander_token", data.token);
        localStorage.setItem("wander_user", JSON.stringify(data.user));
        setUser(data.user);
        return data;
    }, []);

    // Register User
    const handleRegister = useCallback(async (formdata) => {
        const { data } = await authAPI.register(formdata);
        localStorage.setItem("wander_token", data.token);
        localStorage.setItem("wander_user", JSON.stringify(data.user));
        setUser(data.user);
        return data;
    }, []);


    const authValue = useMemo(() => ({
        user,
        loading,
        register: handleRegister,
        login: handleLogin,
        isAuthenticated: !!user,
        isPro: user?.plan === "pro",
        currency: user?.currency || "INR",
    }), [user, loading, handleRegister, handleLogin]);

    return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("use Auth must be consumed within an AuthProvider");
    }
    return context;
}