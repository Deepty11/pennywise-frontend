import {useReducer} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import Alert from '@mui/material/Alert';
import {initialState, signupReducer} from "../reducers/signup_reducer.js";
import {signupUser} from "../service/auth_service.js";
import Loader from "../components/loader.jsx";

export default function SignUpPage() {
    const [state, dispatch] = useReducer(signupReducer, initialState)
    const {formData, loading, success, error} = state;
    const navigate = useNavigate();

    const handleChange = (e) => {
        dispatch({
            type: 'UPDATE_FIELD',
            field: e.target.name,
            value: e.target.value
        })
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            dispatch({
                type: 'SUBMIT_ERROR',
                error: 'Passwords do not match'
            });
            return;
        }

        dispatch({type: 'SUBMIT_START'})

        try {
            console.log(formData)
            const res = await signupUser(formData)
            if(res.status === 200) {
                // OK
                dispatch({type: 'SUBMIT_SUCCESS'})
                navigate('/sign-in',{
                    replace: true,
                    state: {
                        message: 'Account created successfully, Please Login to continue.'
                    }
                } )
            }

        } catch (err) {
            dispatch({
                type: 'SUBMIT_ERROR',
                error: err.message || 'Sign up failed'
            })
        }
    };



    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            {/* Full-view Loader */}
            {loading && <Loader message="Signing up..." />}

            {/* Container Card */}
            <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-md">

                {/* Left Hand Illustration Column */}
                <div className="w-full md:w-1/2 flex items-center justify-center bg-[#FDF8F0] overflow-hidden p-4">
                    <img
                        src="/coin_jar.jpeg"
                        alt="Coin Jar"
                        className="w-full h-full object-contain"
                    />
                </div>
                {/* Right Hand Signup Form Column */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="max-w-md mx-auto w-full">
                        {/* Header */}
                        <div className="text-center mb-6">
                            <h2 className="text-3xl font-extrabold text-[#8a2512] font-sans tracking-tight">
                                Create an account
                            </h2>
                            <p className="text-sm text-gray-500 mt-1 font-medium">Join Pennywise today</p>
                        </div>

                        {/* Error Alert */}
                        {error && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {error}
                            </Alert>
                        )}

                        {/* Success Alert */}
                        {success && (
                            <Alert severity="success" sx={{ mb: 2 }}>
                                Account created successfully!{' '}
                                <Link to="/sign-in" className="font-semibold underline">
                                    Log in now
                                </Link>
                                .
                            </Alert>
                        )}

                        {/* Signup Form */}
                        <form onSubmit={handleSubmit}>
                            <fieldset disabled={loading} className="space-y-4 disabled:opacity-70">

                                {/* Name fields */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="text"
                                            name="firstName"
                                            id="firstName"
                                            required
                                            placeholder="First Name"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            name="lastName"
                                            id="lastName"
                                            required
                                            placeholder="Last Name"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                                        />
                                    </div>
                                </div>

                                {/* Email Address */}
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                                    />
                                </div>
                                {/* Username */}
                                <div>
                                    <input
                                        type="text"
                                        name="username"
                                        id="username"
                                        required
                                        placeholder="Username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                                    />
                                </div>

                                {/* Password */}
                                <div>
                                    <input
                                        type="password"
                                        name="password"
                                        id="password"
                                        required
                                        placeholder="Password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                                    />
                                </div>

                                {/* Verify Password */}
                                <div>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        id="confirmPassword"
                                        required
                                        placeholder="Verify Password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2 flex justify-center">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-32 bg-[#ff8c00] hover:bg-[#e07b00] active:scale-95 disabled:hover:bg-[#ff8c00] disabled:active:scale-100 disabled:cursor-not-allowed text-white font-bold tracking-wider py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8c00] transition duration-150 text-sm cursor-pointer"
                                    >
                                        SIGN UP
                                    </button>
                                </div>
                            </fieldset>
                        </form>

                        {/* "or" Divider */}
                        <div className="flex items-center justify-center my-4">
                            <span className="text-xs text-gray-400 font-medium tracking-wide">or</span>
                        </div>

                        {/* Back to Login Link */}
                        <div className="text-center">
                            <Link
                                to="/login"
                                className="text-sm text-[#1b62cc] hover:underline font-semibold"
                            >
                                Login
                            </Link>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}