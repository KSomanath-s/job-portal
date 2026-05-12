import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const Login = () => {

     const navigate = useNavigate();
    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 flex items-center justify-center p-4">

                <div className="w-full min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 shadow-2xl">

                    {/* LEFT SECTION */}
                    <div className="hidden lg:flex flex-col justify-center px-16 text-white bg-gradient-to-br from-blue-600/30 to-indigo-600/30">

                        <h1 className="text-6xl font-bold leading-tight">
                            Welcome Back 👋
                        </h1>

                        <p className="mt-6 text-xl text-gray-200 leading-9">
                            Login to continue your journey and explore amazing job opportunities.
                        </p>

                        <div className="mt-12 space-y-6">

                            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md text-lg">
                                🚀 Access premium jobs
                            </div>

                            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md text-lg">
                                💼 Track your applications
                            </div>

                            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md text-lg">
                                🔥 Connect with recruiters
                            </div>

                        </div>
                    </div>

                    {/* RIGHT SECTION */}
                    <div className="flex items-center justify-center bg-white px-6 sm:px-10 lg:px-20 py-10">

                        <div className="w-full max-w-md">

                            <h2 className="text-5xl font-bold text-gray-800 text-center">
                                Login
                            </h2>

                            <p className="text-center text-gray-500 mt-3 text-lg">
                                Login to your account
                            </p>

                            <form  className="mt-10 space-y-6">

                                {/* EMAIL */}
                                <div className="relative">

                                    <Mail
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        
                                        placeholder="Email Address"
                                        className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {/* PASSWORD */}
                                <div className="relative">

                                    <Lock
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />

                                    <input
                                        name="password"
                                        
                                        placeholder="Password"
                                        className="w-full pl-12 pr-14 py-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                                    />

                                    <button
                                        type="button"
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                                    >
                                        
                                    </button>
                                </div>

                                {/* REMEMBER + FORGOT */}
                                <div className="flex items-center justify-between text-sm">

                                    <label className="flex items-center gap-2 text-gray-600">
                                        <input type="checkbox" />
                                        Remember me
                                    </label>

                                    <button
                                        type="button"
                                        className="text-blue-600 hover:underline"
                                    >
                                        Forgot Password?
                                    </button>
                                </div>

                                {/* BUTTON */}
                                <button
                                    type="submit"
                                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg hover:scale-[1.02] transition-all duration-300 shadow-lg"
                                >
                                    Login
                                </button>
                            </form>

                            {/* FOOTER */}
                            <p className="text-center text-gray-500 mt-8">
                                Don't have an account?{" "}
                                <span 
                                onClick={() => navigate('/register')}
                                className="text-blue-600 font-semibold cursor-pointer hover:underline">
                                    Register
                                </span>
                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Login;