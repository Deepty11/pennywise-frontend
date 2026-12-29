import { useReducer } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import { initialState, signupReducer } from "../reducers/signup_reducer.js";
import { signupUser } from "../service/auth_service.js";
import Loader from "../components/loader.jsx";
import AuthLayout from "../components/auth_layout.jsx";
import { TextInput } from "../components/ui/input.jsx";
import Button from "../components/ui/button.jsx";

export default function SignUpPage() {
    const [state, dispatch] = useReducer(signupReducer, initialState);
    const { formData, loading, success, error } = state;
    const navigate = useNavigate();

    const handleChange = (e) => {
        dispatch({
            type: "UPDATE_FIELD",
            field: e.target.name,
            value: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            dispatch({
                type: "SUBMIT_ERROR",
                error: "Passwords do not match",
            });
            return;
        }

        dispatch({ type: "SUBMIT_START" });

        try {
            console.log(formData);
            const res = await signupUser(formData);
            if (res.status === 200) {
                // OK
                dispatch({ type: "SUBMIT_SUCCESS" });
                navigate("/sign-in", {
                    replace: true,
                    state: {
                        message:
                            "Account created successfully, Please Login to continue.",
                    },
                });
            }
        } catch (err) {
            dispatch({
                type: "SUBMIT_ERROR",
                error: err.message || "Sign up failed",
            });
        }
    };

    return (
        <>
            {loading && <Loader message="Creating your account..." />}

            <AuthLayout
                title="Create an account"
                subtitle="Start managing your budget with Pennywise"
                footer={
                    <>
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-copper hover:text-copper-hover hover:underline"
                        >
                            Sign in
                        </Link>
                    </>
                }
            >
                {error && (
                    <Alert severity="error" sx={{ mb: 2.5 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mb: 2.5 }}>
                        Account created successfully!{" "}
                        <Link to="/login" className="font-semibold underline">
                            Log in now
                        </Link>
                        .
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <fieldset disabled={loading} className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <TextInput
                                label="First name"
                                type="text"
                                name="firstName"
                                id="firstName"
                                autoComplete="given-name"
                                required
                                placeholder="Jane"
                                value={formData.firstName}
                                onChange={handleChange}
                            />
                            <TextInput
                                label="Last name"
                                type="text"
                                name="lastName"
                                id="lastName"
                                autoComplete="family-name"
                                required
                                placeholder="Doe"
                                value={formData.lastName}
                                onChange={handleChange}
                            />
                        </div>

                        <TextInput
                            label="Email address"
                            type="email"
                            name="email"
                            id="email"
                            autoComplete="email"
                            required
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <TextInput
                            label="Username"
                            type="text"
                            name="username"
                            id="username"
                            autoComplete="username"
                            required
                            placeholder="Choose a username"
                            value={formData.username}
                            onChange={handleChange}
                        />

                        <TextInput
                            label="Password"
                            type="password"
                            name="password"
                            id="password"
                            autoComplete="new-password"
                            required
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                        />

                        <TextInput
                            label="Confirm password"
                            type="password"
                            name="confirmPassword"
                            id="confirmPassword"
                            autoComplete="new-password"
                            required
                            placeholder="Re-enter your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />

                        <div className="pt-2">
                            <Button
                                type="submit"
                                fullWidth
                                size="lg"
                                disabled={loading}
                            >
                                Create Account
                            </Button>
                        </div>
                    </fieldset>
                </form>
            </AuthLayout>
        </>
    );
}
