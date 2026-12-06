import  { useState, useRef } from 'react';

export default function ProfilePage() {
    const fileInputRef = useRef(null);

    // Form state pre-populated with original sign-up fields
    const [formData, setFormData] = useState({
        firstName: 'Rehnuma',
        lastName: 'Reza',
        email: 'user@pennywise.app',
        password: '••••••••',
        confirmPassword: '••••••••',
    });

    // Profile avatar state with a fallback placeholder
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [saveStatus, setSaveStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setAvatarPreview(imageUrl);
        }
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setSaveStatus('Passwords do not match');
            return;
        }
        setSaveStatus('Profile updated successfully!');
        setTimeout(() => setSaveStatus(''), 3000);
    };

    return (
        <div className="w-full flex justify-center py-4 font-sans text-[#4e3a24]">
            {/* Container Card */}
            <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#f1eae0] shadow-sm p-8 md:p-10">

                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-[#8a2512] font-serif tracking-tight">
                        Account Profile
                    </h2>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        Manage your personal credentials and preferences
                    </p>
                </div>

                {/* Circular Avatar Upload Section */}
                <div className="flex flex-col items-center justify-center mb-8">
                    <div className="relative group">
                        {/* Avatar Circle */}
                        <div className="w-28 h-28 rounded-full border-4 border-[#eba83a] bg-[#fef9f1] flex items-center justify-center overflow-hidden shadow-inner">
                            {avatarPreview ? (
                                <img
                                    src={avatarPreview}
                                    alt="Profile Preview"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <svg
                                    className="w-14 h-14 text-[#eba83a]"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                                </svg>
                            )}
                        </div>

                        {/* Hidden native file input */}
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/*"
                            className="hidden"
                        />

                        {/* Camera / Upload Button Overlay */}
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute bottom-0 right-0 bg-[#ff8c00] hover:bg-[#e07b00] text-white p-2.5 rounded-full shadow-md transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8c00]"
                            title="Upload new photo"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                                />
                                <circle cx="12" cy="13" r="4" />
                            </svg>
                        </button>
                    </div>
                    <span className="text-xs text-gray-400 mt-2 font-medium">Click the camera icon to upload photo</span>
                </div>

                {/* Profile Update Form */}
                <form onSubmit={handleSave} className="space-y-4">
                    {/* First & Last Name Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1 ml-0.5">First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                id="firstName"
                                required
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="First Name"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1 ml-0.5">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                id="lastName"
                                required
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Last Name"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                            />
                        </div>
                    </div>

                    {/* Email Address */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1 ml-0.5">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1 ml-0.5">Password</label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            required
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                        />
                    </div>

                    {/* Verify Password */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1 ml-0.5">Verify Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            id="confirmPassword"
                            required
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Verify Password"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                        />
                    </div>

                    {/* Feedback Message */}
                    {saveStatus && (
                        <div className={`text-center text-xs font-semibold pt-1 ${saveStatus.includes('successfully') ? 'text-green-600' : 'text-red-500'}`}>
                            {saveStatus}
                        </div>
                    )}

                    {/* Save Button */}
                    <div className="pt-4 flex justify-center">
                        <button
                            type="submit"
                            className="w-40 bg-[#ff8c00] hover:bg-[#e07b00] active:scale-95 text-white font-bold tracking-wider py-2.5 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8c00] transition duration-150 text-sm"
                        >
                            SAVE CHANGES
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}