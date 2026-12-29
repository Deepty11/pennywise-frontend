import {Link, useLocation, useNavigate} from "react-router-dom";
import Alert from "@mui/material/Alert";
import {useReducer} from "react";
import {initialState, loginReducer} from "../reducers/login_reducer.js";
import {useAuth} from "../context/auth_context.js";
import Loader from "../components/loader.jsx";

const LoginPage = () => {
  const [state, dispatch] = useReducer(loginReducer, initialState);
  const {formData, loading, error, success} = state;

  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const message = location.state?.message; // undefined if came directly
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({
      type: 'UPDATE_FIELD',
      field: name,
      value: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({ type: 'SUBMIT_START' });

    try {
      await login(formData);
      dispatch({ type: 'SUBMIT_SUCCESS' });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      dispatch({
        type: 'SUBMIT_ERROR',
        error: err.message || 'Sign in failed'
      });
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-gray-50">
      {/* Full-view Loader */}
      {loading && <Loader message="Signing in..." />}

      <div className="flex flex-col md:flex-row items-center w-full max-w-4xl bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Left Side: Image container */}
        <div className="w-full md:w-1/2 h-72 md:h-96 flex items-center justify-center bg-[#FDF8F0] overflow-hidden p-4">
          <img
            src="/coin_jar.jpeg"
            alt="Coin Jar"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col items-center justify-center">
          <div className="w-full max-w-xs">
            <h1 className="text-3xl font-bold mb-6 text-orange-800 text-center italic">
              Welcome to Pennywise
            </h1>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {/* Success Alert */}
            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Signed in successfully!
              </Alert>
            )}

            {/* Redirect Notice from Sign Up */}
            {!error && !success && message && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <fieldset disabled={loading} className="space-y-4 disabled:opacity-70">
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
                <div className="flex flex-col gap-1 items-center">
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
                  <label className="text-sm text-blue-500 hover:text-blue-700 hover:underline cursor-pointer">
                    Forgot Password?
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex justify-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-32 bg-[#ff8c00] hover:bg-[#e07b00] active:scale-95 disabled:hover:bg-[#ff8c00] disabled:active:scale-100 disabled:cursor-not-allowed text-white font-bold tracking-wider py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8c00] transition duration-150 text-sm cursor-pointer"
                  >
                    SIGN IN
                  </button>
                </div>
              </fieldset>
            </form>

            {/* "or" Divider */}
            <div className="flex items-center justify-center my-4">
              <span className="text-xs text-gray-400 font-medium tracking-wide">or</span>
            </div>

            <div className="text-center">
              <Link
                to="/sign-up"
                className="text-sm text-[#1b62cc] hover:underline font-semibold"
              >
                Create an account
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;