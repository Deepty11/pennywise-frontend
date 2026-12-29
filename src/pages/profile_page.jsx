import { useState, useRef } from "react";
import Alert from "@mui/material/Alert";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import PageHeader from "../components/ui/page_header.jsx";
import Card from "../components/ui/card.jsx";
import Button from "../components/ui/button.jsx";
import { TextInput } from "../components/ui/input.jsx";

export default function ProfilePage() {
    const fileInputRef = useRef(null);

    // Form state pre-populated with original sign-up fields
    const [formData, setFormData] = useState({
        firstName: "Rehnuma",
        lastName: "Reza",
        email: "user@pennywise.app",
        password: "••••••••",
        confirmPassword: "••••••••",
    });

    // Profile avatar state with a fallback placeholder
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [saveStatus, setSaveStatus] = useState("");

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
            setSaveStatus("Passwords do not match");
            return;
        }
        setSaveStatus("Profile updated successfully!");
        setTimeout(() => setSaveStatus(""), 3000);
    };

    const isSuccess = saveStatus.includes("successfully");

    return (
        <div className="space-y-6">
            <PageHeader
                title="Account Profile"
                subtitle="Manage your personal details and security credentials"
            />

            <div className="mx-auto max-w-2xl">
                <Card padding="lg">
                    {/* Avatar Row */}
                    <div className="mb-7 flex flex-col items-center gap-5 border-b border-line pb-7 sm:flex-row">
                        <div className="relative shrink-0">
                            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-line bg-copper-soft text-copper">
                                {avatarPreview ? (
                                    <img
                                        src={avatarPreview}
                                        alt="Profile Preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <PersonOutlinedIcon sx={{ fontSize: 36 }} />
                                )}
                            </div>

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                accept="image/*"
                                className="hidden"
                            />

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                aria-label="Upload new photo"
                                title="Upload new photo"
                                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-copper text-white shadow-sm transition-colors hover:bg-copper-hover cursor-pointer"
                            >
                                <PhotoCameraOutlinedIcon sx={{ fontSize: 15 }} />
                            </button>
                        </div>

                        <div className="text-center sm:text-left">
                            <h2 className="font-display text-lg font-semibold text-ink">
                                {formData.firstName} {formData.lastName}
                            </h2>
                            <p className="text-sm text-ink-secondary">{formData.email}</p>
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="mt-2 text-xs font-semibold text-copper hover:text-copper-hover hover:underline cursor-pointer"
                            >
                                Change profile photo
                            </button>
                        </div>
                    </div>

                    {/* Profile Form */}
                    <form onSubmit={handleSave} className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <TextInput
                                label="First Name"
                                type="text"
                                name="firstName"
                                id="firstName"
                                required
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="First Name"
                            />
                            <TextInput
                                label="Last Name"
                                type="text"
                                name="lastName"
                                id="lastName"
                                required
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Last Name"
                            />
                        </div>

                        <TextInput
                            label="Email Address"
                            type="email"
                            name="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address"
                        />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <TextInput
                                label="Password"
                                type="password"
                                name="password"
                                id="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                            />
                            <TextInput
                                label="Verify Password"
                                type="password"
                                name="confirmPassword"
                                id="confirmPassword"
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Verify Password"
                            />
                        </div>

                        {saveStatus && (
                            <Alert severity={isSuccess ? "success" : "error"}>
                                {saveStatus}
                            </Alert>
                        )}

                        <div className="flex justify-end border-t border-line pt-5">
                            <Button type="submit" size="md">
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
}
