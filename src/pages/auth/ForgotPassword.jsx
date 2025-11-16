import React, { useState } from "react";
import { Mail, ArrowLeft, SendHorizonal } from "lucide-react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6] px-4">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-[#CBDCEB]">

        {/* TOP HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            to="/login"
            className="text-[#6D94C5] hover:text-[#345B87] transition"
          >
            <ArrowLeft size={24} />
          </Link>

          <h2 className="text-2xl font-bold text-[#345B87]">
            Forgot Password
          </h2>
        </div>

        <p className="text-sm text-[#4C5A69] leading-relaxed mb-6">
          Enter your registered email and we’ll send you a password reset link.
        </p>

        {/* EMAIL INPUT */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-[#345B87] mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D94C5]" />

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full pl-10 pr-3 py-3 bg-white border border-[#CBDCEB] rounded-lg 
              text-[#345B87] placeholder-[#345B87]/60 text-sm
              focus:outline-none focus:ring-2 focus:ring-[#6D94C5]"
            />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          className="w-full py-3 bg-[#6D94C5] hover:bg-[#345B87] transition text-white 
          font-semibold rounded-lg flex justify-center items-center gap-2"
        >
          <SendHorizonal size={18} />
          Send Reset Link
        </button>

        {/* BACK TO LOGIN */}
        <p className="text-center text-sm mt-6 text-[#4C5A69]">
          Remember your password?{" "}
          <Link
            to="/login"
            className="text-[#6D94C5] font-semibold hover:text-[#345B87]"
          >
            Back to Login
          </Link>
        </p>
      </div>

    </div>
  );
};

export default ForgotPassword;
