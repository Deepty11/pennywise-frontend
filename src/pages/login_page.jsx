import { Link, useLocation, useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";
import { useReducer } from "react";
import { initialState, loginReducer } from "../reducers/login_reducer.js";
import { useAuth } from "../context/auth_context.js";
import Loader from "../components/loader.jsx";
import AuthLayout from "../components/auth_layout.jsx";
import { TextInput } from "../components/ui/input.jsx";
import Button from "../components/ui/button.jsx";

const LoginPage = () => {
    const [state, dispatch] = useReducer(loginReducer, initialState);
    const { formData, loading, error, success } = state;

    const { login } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const message = location.state?.message; // undefined if came directly
    const redirectTo = location.state?.from?.pathname || "/dashboard";

    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch({
            type: "UPDATE_FIELD",
            field: name,
            value: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch({ type: "SUBMIT_START" });

        try {
            await login(formData);
            dispatch({ type: "SUBMIT_SUCCESS" });
            navigate(redirectTo, { replace: true });
        } catch (err) {
            dispatch({
                type: "SUBMIT_ERROR",
                error: err.message || "Sign in failed",
            });
        }
    };

    return (
        <>
            {loading && <Loader message="Signing in..." />}

            <AuthLayout
                title="Welcome back"
                subtitle="Sign in to your Pennywise account"
                footer={
                    <>
                        Don&apos;t have an account?{" "}
                        <Link
                            to="/sign-up"
                            className="font-semibold text-copper hover:text-copper-hover hover:underline"
                        >
                            Create an account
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
                        Signed in successfully!
                    </Alert>
                )}

                {!error && !success && message && (
                    <Alert severity="success" sx={{ mb: 2.5 }}>
                        {message}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <fieldset disabled={loading} className="space-y-4">
                        <TextInput
                            label="Username"
                            type="text"
                            name="username"
                            id="username"
                            autoComplete="username"
                            required
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                        />

                        <div>
                            <TextInput
                                label="Password"
                                type="password"
                                name="password"
                                id="password"
                                autoComplete="current-password"
                                required
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <div className="mt-1.5 flex justify-end">
                                <span className="text-xs font-medium text-copper hover:text-copper-hover hover:underline cursor-pointer">
                                    Forgot password?
                                </span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button
                                type="submit"
                                fullWidth
                                size="lg"
                                disabled={loading}
                            >
                                Sign In
                            </Button>
                        </div>
                    </fieldset>
                </form>
            </AuthLayout>
        </>
    );
};

export default LoginPage;
