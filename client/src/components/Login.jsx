import React from "react";
import { loginUser } from "../api";

const Login = ({ onLogin, goToRegister }) => {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await loginUser({ email, password });

            // Save JWT token
            localStorage.setItem("token", res.token);

            // Move to dashboard
            onLogin(res);
        } catch (err) {
            setError(err?.response?.data?.message || "Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
            <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-gray-800 test-center">Login</h1>

                {error && (
                    <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        required
                        className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                        className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-sm mt-5 text-center">
                    <button
                        onClick={goToRegister}
                        className="text-indigo-600 font-semibold"
                    >
                        Register
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Login;