import React from 'react'
import { useActionState, useState, useEffect } from 'react';
import { NavLink, useParams, useNavigate } from 'react-router-dom';

export default function ApplyJobPage() {
    const [result, formAction, isPending] = useActionState(applyJobAction, null, {
        withPending: true
    });
    const [jobDetails, setJobDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const {jobId} = useParams();
    const userId = localStorage.getItem("userId");
    const username = localStorage.getItem("username");
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/jobs/${jobId}`)
            .then(res => res.json())
            .then(data => {
                setJobDetails(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch job details:", err);
                setLoading(false);
            })
    }, [jobId]);

    async function applyJobAction(_, formData) {
        const res = await fetch('http://127.0.0.1:8000/apply', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                job: jobId,
                applicant: userId
            })
        });
        const data = await res.json();
        if (res.ok) {
            return { message: data.message, success: true }
        }
        return { message: data.message, success: false }
    }

    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-50 shadow-md">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    <h1 className="text-2xl font-bold text-gradient">
                        💼 JobShell
                    </h1>

                    <nav className="hidden md:flex gap-8 text-sm font-medium">
                        <a href="#" className="text-gray-700 hover:text-purple-600 transition">Jobs</a>
                        <a href="#" className="text-gray-700 hover:text-purple-600 transition">Companies</a>
                        <a href="#" className="text-gray-700 hover:text-purple-600 transition">Applications</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-semibold text-white shadow-lg">
                                {username?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-medium text-gray-700 hidden sm:block">{username}</span>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-pink-600 rounded-lg hover:from-red-600 hover:to-pink-700 transition shadow-md"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Back Button */}
                <NavLink
                    to="/jobs"
                    className="inline-flex items-center gap-2 mb-8 px-4 py-2 text-purple-600 hover:text-purple-700 font-semibold rounded-lg hover:bg-purple-100 transition"
                >
                    ← Back to Jobs
                </NavLink>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Job Details - Left Side */}
                    <div className="lg:col-span-2">
                        {loading ? (
                            <div className="glass-effect rounded-2xl p-8 text-center">
                                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                                <p className="mt-4 text-gray-600">Loading job details...</p>
                            </div>
                        ) : jobDetails ? (
                            <div className="glass-effect rounded-2xl p-8 shadow-lg">
                                <div className="mb-6">
                                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                                        {jobDetails.title}
                                    </h1>
                                    <p className="text-2xl font-semibold text-gray-700">{jobDetails.company}</p>
                                    <p className="mt-2 text-sm text-gray-500">
                                        Posted on {new Date(jobDetails.posted_on).toLocaleDateString("en-US", {
                                            month: "long",
                                            day: "numeric",
                                            year: "numeric"
                                        })}
                                    </p>
                                </div>

                                <div className="grid grid-cols-3 gap-4 py-6 border-b-2 border-gray-200">
                                    <div className="glass-effect p-4 rounded-lg text-center">
                                        <p className="text-gray-600 text-sm">Location</p>
                                        <p className="font-bold text-gray-900 mt-1">📍 {jobDetails.location}</p>
                                    </div>
                                    <div className="glass-effect p-4 rounded-lg text-center">
                                        <p className="text-gray-600 text-sm">Salary</p>
                                        <p className="font-bold text-gray-900 mt-1">💰 {jobDetails.salary_range}</p>
                                    </div>
                                    <div className="glass-effect p-4 rounded-lg text-center">
                                        <p className="text-gray-600 text-sm">Type</p>
                                        <p className="font-bold text-gray-900 mt-1">🕒 Full Time</p>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Role</h3>
                                    <p className="text-gray-700 leading-relaxed text-lg">
                                        This is an exciting opportunity to join our team and make an impact. We're looking for talented professionals who are passionate about their craft and ready to grow with us.
                                    </p>
                                </div>

                                <div className="mt-8 grid grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-3 text-lg">What You'll Do</h4>
                                        <ul className="space-y-2 text-gray-700">
                                            <li className="flex items-start gap-3">
                                                <span className="text-purple-600 font-bold">✓</span>
                                                <span>Contribute to meaningful projects</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="text-purple-600 font-bold">✓</span>
                                                <span>Collaborate with talented teams</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="text-purple-600 font-bold">✓</span>
                                                <span>Drive innovation and growth</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-3 text-lg">What We Offer</h4>
                                        <ul className="space-y-2 text-gray-700">
                                            <li className="flex items-start gap-3">
                                                <span className="text-emerald-600 font-bold">✓</span>
                                                <span>Competitive salary & benefits</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="text-emerald-600 font-bold">✓</span>
                                                <span>Professional development</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="text-emerald-600 font-bold">✓</span>
                                                <span>Flexible work arrangements</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="glass-effect rounded-2xl p-8 text-center">
                                <p className="text-xl text-gray-600">Job details not found</p>
                            </div>
                        )}
                    </div>

                    {/* Application Form - Right Side */}
                    <div className="lg:col-span-1">
                        <div className="glass-effect rounded-2xl p-8 shadow-lg sticky top-24">
                            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                                Apply Now
                            </h2>

                            <form action={formAction} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Your Profile
                                    </label>
                                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-2 border-purple-200">
                                        <p className="font-semibold text-gray-900">{username}</p>
                                        <p className="text-xs text-gray-600 mt-1">User ID: {userId}</p>
                                    </div>
                                </div>

                                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                                    <p className="text-sm text-blue-700">
                                        ℹ️ <span className="font-semibold">Your profile will be shared with the recruiter</span>
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isPending || !result?.success}
                                    className="w-full py-3 font-bold text-white rounded-lg transition shadow-lg
                        disabled:opacity-50 disabled:cursor-not-allowed
                        bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                >
                                    {isPending ? "⏳ Submitting..." : result?.success ? "✓ Applied Successfully" : "Apply Now"}
                                </button>

                                {result && (
                                    <div className={`p-4 rounded-lg text-sm font-semibold ${
                                        result.success
                                            ? "bg-green-50 text-green-700 border border-green-200"
                                            : "bg-red-50 text-red-700 border border-red-200"
                                    }`}>
                                        {result.message}
                                    </div>
                                )}

                                {result?.success && (
                                    <NavLink
                                        to="/jobs"
                                        className="block w-full px-4 py-3 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition"
                                    >
                                        Back to Jobs
                                    </NavLink>
                                )}
                            </form>

                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <p className="text-xs text-gray-500 text-center">
                                    Having issues? <a href="#" className="text-purple-600 font-semibold hover:text-purple-700">Contact Support</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="glass-effect mt-16">
                <div className="mx-auto max-w-7xl px-6 py-8 text-center">
                    <p className="text-sm text-gray-600">
                        © 2026 JobShell.com | Good luck with your application!
                    </p>
                </div>
            </footer>
        </div>
    )
}
