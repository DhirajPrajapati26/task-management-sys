import React, { useState, useEffect } from 'react';
import api from '../api/api';

const UserPage = ({ user, onUpdateUser }) => {
    const [profile, setProfile] = useState({ name: '', email: '', role: '' });
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setProfile({
                name: user.name || '',
                email: user.email || '',
                role: user.role || 'user',
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        setSaved(false);
        setError('');
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.put('/auth/profile', {
                name: profile.name,
                email: profile.email,
            });
            onUpdateUser(res.data.user || res.data);
            setSaved(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    const displayLabel = profile.name || profile.email || 'User';

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
                <p className="text-sm text-gray-500 mt-1">
                    View and update your account details.
                </p>
            </div>

            {saved && (
                <div className="p-3 text-sm text-green-700 bg-green-100 rounded-lg">
                    Profile updated successfully!
                </div>
            )}
            {error && (
                <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSave}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5"
            >
                <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
                        {displayLabel.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">{displayLabel}</h2>
                        <p className="text-sm text-gray-500 capitalize">{profile.role}</p>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
                    >
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UserPage;