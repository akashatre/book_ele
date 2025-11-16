import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Loader2 } from "lucide-react";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      console.log("Login Details:", form);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6] px-4">

      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-[#CBDCEB]">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-[#345B87]">
          Welcome Back
        </h2>
        <p className="text-center text-[#4C5A69] mt-1 text-sm">
          Login to continue your services
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-[#345B87]">
              Email Address
            </label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D94C5]" size={18} />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="example@email.com"
                className="w-full pl-11 pr-3 py-3 border border-[#CBDCEB] 
                rounded-lg text-sm focus:ring-2 focus:ring-[#6D94C5] outline-none
                bg-white text-[#345B87]"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-[#345B87]">
              Password
            </label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D94C5]" size={18} />
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-11 pr-3 py-3 border border-[#CBDCEB] 
                rounded-lg text-sm focus:ring-2 focus:ring-[#6D94C5] outline-none
                bg-white text-[#345B87]"
              />
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right -mt-2">
            <Link
              to="/forgot-password"
              className="text-sm text-[#345B87] hover:underline font-medium"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6D94C5] text-white py-3 rounded-lg font-semibold shadow 
            hover:bg-[#345B87] transition disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={18} />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* Signup Section */}
        <p className="text-center mt-6 text-sm text-[#4C5A69]">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-[#345B87] font-medium hover:underline">
            Create Account
          </Link>
        </p>

        {/* Register as Electrician */}
        <p className="text-center mt-2 text-sm">
          <Link to="/electrician-register" className="text-[#6D94C5] hover:underline font-medium">
            Register as Electrician
          </Link>
        </p>

        {/* Register as Client */}
        <p className="text-center mt-1 text-sm">
          <Link to="/signup" className="text-[#6D94C5] hover:underline font-medium">
            Register as Client
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
