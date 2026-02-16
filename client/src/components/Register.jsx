import React from "react";
import { registerUser } from "../api";

const Register = ({ onRegister, goToLogin }) => {
    const [form, setForm] = React.useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await registerUser(form);

            // Save token
            localStorage.setItem("token", res.token);

            // Move to dashboard
            onRegister(res);
        } catch (err) {
            setError(err?.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
            <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-md">
                <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Register</h1>

                {error && (
                    <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        required
                        className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        required
                        className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                        className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all"
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>
                </form>

                <p className="text-sm mt-5 text-center">
                    Already have an account?{" "}
                    <button
                        onClick={goToLogin}
                        className="text-indigo-600 font-semibold"
                    >
                        Login
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Register;