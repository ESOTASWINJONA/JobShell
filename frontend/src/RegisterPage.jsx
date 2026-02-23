import React from 'react'
import { useActionState } from "react"
import { NavLink } from 'react-router-dom';

async function registerAction(_, formData) {
    const json = Object.fromEntries(formData);
    const res = await fetch('http://127.0.0.1:8000/register', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(json)
    });

    const data = await res.json();
    return data.message || "Registration Failed"
}

export default function RegisterPage() {
    const [message, formAction, isPending] = useActionState(registerAction, "", {
        withPending: true
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-teal-400 to-blue-500">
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
                        Start Your <span className="text-yellow-200">Journey Today</span>
                    </h1>
                    <p className="text-lg text-white/90 mb-8">
                        Join our growing community of professionals and find the perfect job that matches your skills and aspirations.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-yellow-300 flex items-center justify-center text-white font-bold">✓</span>
                            <span className="text-white/90">100% Free to register</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-yellow-300 flex items-center justify-center text-white font-bold">✓</span>
                            <span className="text-white/90">Get instant job recommendations</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-yellow-300 flex items-center justify-center text-white font-bold">✓</span>
                            <span className="text-white/90">Apply with one click</span>
                        </li>
                    </ul>
                </section>

                <section className="glass-effect rounded-2xl p-10 shadow-2xl animate-slide-in">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                            Create Account
                        </h2>
                        <p className="text-gray-600 mt-2">Join thousands of job seekers</p>
                    </div>

                    <form action={formAction} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username
                            </label>
                            <input 
                                name='username' 
                                placeholder="Choose your username"
                                required
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition bg-white/80" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input 
                                type="email" 
                                name='email' 
                                placeholder="Enter your email"
                                required
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition bg-white/80" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <input 
                                name='password' 
                                type="password" 
                                placeholder="Minimum 6 characters"
                                required
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition bg-white/80" 
                            />
                        </div>

                        <button 
                            disabled={isPending} 
                            type='submit' 
                            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-3 rounded-lg shadow-lg transition disabled:opacity-50"
                        >
                            {isPending ? 'Creating Account...' : 'Create Account'}
                        </button>

                        {message && (
                            <p className={`text-center text-sm font-medium ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
                                {message}
                            </p>
                        )}

                        <p className="text-xs text-gray-600 text-center">
                            By registering, you agree to our
                            <a href="#" className="text-emerald-600 hover:text-emerald-700 font-semibold"> Terms & Conditions</a>
                        </p>

                        <p className="text-center text-gray-700">
                            Already have an account?{' '}
                            <NavLink to="/login" className="font-bold text-emerald-600 hover:text-emerald-700 transition">
                                Login here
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
