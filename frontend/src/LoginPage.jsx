import React, { useActionState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

async function loginAction(_, formData) {
    const json = Object.fromEntries(formData);
    const res = await fetch('http://127.0.0.1:8000/login', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(json)
    });

    const data = await res.json();

    if (res.ok) {
        localStorage.setItem("userId", data.user_id);
        localStorage.setItem("username", data.username);
    }

    return data.message || "Login Failed"
}

export default function LoginPage() {
    const [message, formAction, isPending] = useActionState(loginAction, "", {
        withPending: true
    });
    const navigate = useNavigate();

    if(message == "Login successful") {
        navigate("/jobs")
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-400 to-pink-400">
            <header className="glass-effect">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="text-2xl font-bold text-gradient">
                        💼 JobShell
                    </div>
                    <nav className="hidden md:flex gap-8 text-sm font-medium">
                        <a href="#" className="text-white/80 hover:text-white transition">Jobs</a>
                        <a href="#" className="text-white/80 hover:text-white transition">Companies</a>
                        <a href="#" className="text-white/80 hover:text-white transition">Services</a>
                    </nav>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <section className="hidden md:block text-white animate-slide-in">
                    <h1 className="text-5xl font-bold leading-tight mb-6">
                        Find Your <span className="text-yellow-200">Dream Job</span>
                    </h1>
                    <p className="text-lg text-white/90 mb-8">
                        Join thousands of professionals discovering their perfect career opportunities with JobShell.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold">✓</span>
                            <span className="text-white/90">Trusted by 10,000+ recruiters</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold">✓</span>
                            <span className="text-white/90">Personalized job recommendations</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold">✓</span>
                            <span className="text-white/90">One-click apply to top companies</span>
                        </li>
                    </ul>
                </section>

                <section className="glass-effect rounded-2xl p-10 shadow-2xl animate-slide-in">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            Welcome Back
                        </h2>
                        <p className="text-gray-600 mt-2">Login to your account to continue</p>
                    </div>

                    <form action={formAction} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username
                            </label>
                            <input 
                                type="text" 
                                name='username' 
                                placeholder="Enter your username"
                                required
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition bg-white/80" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <input  
                                name='password' 
                                type="password" 
                                placeholder="Enter your password"
                                required
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition bg-white/80" 
                            />
                        </div>

                        <div className="text-right">
                            <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                                Forgot Password?
                            </a>
                        </div>

                        <button 
                            disabled={isPending} 
                            type='submit' 
                            className="w-full btn-gradient text-white font-bold py-3 rounded-lg shadow-lg disabled:opacity-50"
                        >
                            {isPending ? 'Logging in...' : 'Login'}
                        </button>

                        {message && (
                            <p className={`text-center text-sm font-medium ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
                                {message}
                            </p>
                        )}

                        <p className="text-center text-gray-700">
                            New to JobShell?{' '}
                            <NavLink to="/register" className="font-bold text-purple-600 hover:text-purple-700 transition">
                                Create Account
                            </NavLink>
                        </p>
                    </form>
                </section>
            </main>

            <footer className="text-center py-6 text-white/70 text-sm">
                © 2026 JobShell.com | All rights reserved
            </footer>
        </div>
    )
}
