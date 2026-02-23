import React from 'react'
import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

export default function JobListPage() {
    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLocation, setSelectedLocation] = useState('');
    const [selectedJobType, setSelectedJobType] = useState('');
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const username = localStorage.getItem("username");
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://127.0.0.1:8000/jobs")
            .then(res => res.json())
            .then(data => {
                setJobs(data);
                setFilteredJobs(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch jobs:", err);
                setLoading(false);
            })
    }, [])

    // Handle search and filter
    useEffect(() => {
        let result = jobs;

        if (searchTerm) {
            result = result.filter(job =>
                job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.company.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedLocation) {
            result = result.filter(job =>
                job.location.toLowerCase().includes(selectedLocation.toLowerCase())
            );
        }

        if (selectedJobType) {
            result = result.filter(job => job.job_type === selectedJobType);
        }

        setFilteredJobs(result);
    }, [searchTerm, selectedLocation, selectedJobType, jobs]);

    const toggleFavorite = (jobId) => {
        setFavorites(prev =>
            prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
        );
    };

    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("username");
        navigate("/login");
    };

    const getUniqueLocations = () => {
        return [...new Set(jobs.map(job => job.location))];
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
            <main className="mx-auto w-full max-w-7xl px-4 py-8">
                {/* Search and Filter Section */}
                <div className="glass-effect rounded-2xl p-6 mb-8 shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Find Your Next Opportunity</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search Input */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
                            <input
                                type="text"
                                placeholder="Job title or company"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition bg-white"
                            />
                        </div>

                        {/* Location Filter */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                            <select
                                value={selectedLocation}
                                onChange={(e) => setSelectedLocation(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition bg-white"
                            >
                                <option value="">All Locations</option>
                                {getUniqueLocations().map(loc => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>

                        {/* Job Type Filter */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Job Type</label>
                            <select
                                value={selectedJobType}
                                onChange={(e) => setSelectedJobType(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition bg-white"
                            >
                                <option value="">All Types</option>
                                <option value="Full Time">Full Time</option>
                                <option value="Part Time">Part Time</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>

                        {/* Reset Button */}
                        <div className="flex items-end">
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setSelectedLocation('');
                                    setSelectedJobType('');
                                }}
                                className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-semibold transition shadow-md"
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900">Available Jobs</h3>
                            <p className="mt-1 text-sm text-gray-600">
                                {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
                            </p>
                        </div>
                        {favorites.length > 0 && (
                            <div className="badge-gradient text-white px-4 py-2 rounded-full text-sm font-semibold">
                                ❤️ {favorites.length} Saved
                            </div>
                        )}
                    </div>
                </div>

                {/* Jobs Grid */}
                <div className="space-y-4">
                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                            <p className="mt-4 text-gray-600">Loading jobs...</p>
                        </div>
                    ) : filteredJobs.length === 0 ? (
                        <div className="glass-effect rounded-xl p-12 text-center">
                            <p className="text-xl text-gray-600 font-semibold">No jobs found</p>
                            <p className="mt-2 text-gray-500">Try adjusting your filters or search terms</p>
                        </div>
                    ) : (
                        filteredJobs.map(job => (
                            <div key={job.id} className="glass-effect rounded-xl p-6 card-hover group animate-slide-in">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:to-pink-700">
                                            {job.title}
                                        </h3>
                                        <p className="mt-2 text-sm font-semibold text-gray-700">{job.company}</p>
                                        <p className='text-xs text-gray-500 mt-1'>
                                            {new Date(job.posted_on).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric"
                                            })}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => toggleFavorite(job.id)}
                                        className={`ml-4 px-4 py-2 rounded-lg font-semibold transition ${
                                            favorites.includes(job.id)
                                                ? 'bg-pink-100 text-pink-600 hover:bg-pink-200'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    >
                                        {favorites.includes(job.id) ? '❤️ Saved' : '🤍 Save'}
                                    </button>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-3">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 px-4 py-2 text-sm font-semibold text-blue-700">
                                        📍 {job.location}
                                    </span>
                                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 px-4 py-2 text-sm font-semibold text-green-700">
                                        💰 {job.salary_range}
                                    </span>
                                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 text-sm font-semibold text-purple-700">
                                        🕒 Full Time
                                    </span>
                                </div>

                                <div className="mt-5 flex justify-end">
                                    <NavLink 
                                        to={`/apply/${job.id}`} 
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition shadow-md"
                                    >
                                        View & Apply →
                                    </NavLink>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="glass-effect mt-16">
                <div className="mx-auto max-w-7xl px-6 py-8 text-center">
                    <p className="text-sm text-gray-600">
                        © 2026 JobShell.com | Connecting talents with opportunities
                    </p>
                </div>
            </footer>
        </div>
    )
}
