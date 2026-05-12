import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Register = () => {

    const roles = ["candidate", "admin"];
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: '',
        role: "candidate",
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    };

    const handleSubmitt = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);

            // API CALL HERE
            const response = await axios.post("http://localhost:3000/api/auth/register", {
                ...formData
            })

            console.log("Register Data:", response.data);
            navigate('/login');
            setFormData({
                name: "",
                email: "",
                password: '',
                role: "candidate",
            })
        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 flex items-center justify-center p-4">

                <div className="w-full min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 shadow-2xl">

                    {/* LEFT SECTION */}
                    <div className="hidden lg:flex flex-col justify-center px-16 text-white bg-gradient-to-br from-blue-600/30 to-indigo-600/30">

                        <h1 className="text-5xl font-bold leading-tight">
                            Find Your Dream Job
                        </h1>

                        <p className="mt-6 text-lg text-gray-200 leading-8">
                            Connect with top companies and explore thousands of opportunities designed for your career growth.
                        </p>

                        <div className="mt-10 space-y-5">

                            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-md">
                                🚀 Apply to premium companies
                            </div>

                            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-md">
                                💼 Build your professional profile
                            </div>

                            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-md">
                                🔥 Get hired faster
                            </div>

                        </div>
                    </div>

                    {/* RIGHT SECTION */}
                    <div className="flex items-center justify-center bg-white px-6 sm:px-10 lg:px-20 py-10">

                        <div className="w-full max-w-md">

                            <h2 className="text-4xl font-bold text-gray-800 text-center">
                                Create Account
                            </h2>

                            <p className="text-center text-gray-500 mt-3">
                                Register to apply for jobs
                            </p>

                            <form onSubmit={handleSubmitt} className="mt-10 space-y-6">

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Full Name"
                                    className="w-full px-5 py-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email Address"
                                    className="w-full px-5 py-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    className="w-full px-5 py-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {
                                        roles.map((role, index) => (
                                            <option key={index} value={role}>
                                                {role}
                                            </option>
                                        ))
                                    }
                                </select>

                                <button
                                    disabled={isLoading}
                                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg hover:scale-[1.02] transition-all duration-300 shadow-lg disabled:opacity-50"
                                >
                                    {isLoading ? "Registering..." : "Register"}
                                </button>
                            </form>

                            <p className="text-center text-gray-500 mt-8">
                                Already have an account?{" "}
                                <span
                                    onClick={() => navigate('/login')}
                                    className="text-blue-600 font-semibold cursor-pointer hover:underline">
                                    Login
                                </span>
                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Register