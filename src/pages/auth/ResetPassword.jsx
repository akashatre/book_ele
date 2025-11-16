import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6] px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-[#CBDCEB]">

        {/* HEADER */}
        <h2 className="text-2xl font-bold text-[#345B87] text-center mb-2">
          Reset Your Password
        </h2>
        <p className="text-center text-[#4C5A69] text-sm mb-6">
          Enter your new password below. Make sure it is strong and secure.
        </p>

        {/* PASSWORD */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-[#345B87] mb-2">
            New Password
          </label>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D94C5]" />

            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create new password"
              className="w-full pl-10 pr-11 py-3 bg-white border border-[#CBDCEB] 
              rounded-lg outline-none focus:ring-2 focus:ring-[#6D94C5] text-[#345B87]"
            />

            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#6D94C5]"
            >
              {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-[#345B87] mb-2">
            Confirm Password
          </label>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D94C5]" />

            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full pl-10 pr-11 py-3 bg-white border border-[#CBDCEB] 
              rounded-lg outline-none focus:ring-2 focus:ring-[#6D94C5] text-[#345B87]"
            />

            <span
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#6D94C5]"
            >
              {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
        </div>

        {/* RESET BUTTON */}
        <button
          className="w-full py-3 bg-[#6D94C5] hover:bg-[#345B87] transition 
          text-white font-semibold rounded-lg shadow-md text-sm"
        >
          Reset Password
        </button>

        {/* BACK TO LOGIN */}
        <p className="text-center text-sm mt-6 text-[#4C5A69]">
          Back to{" "}
          <Link
            to="/login"
            className="text-[#6D94C5] font-semibold hover:text-[#345B87]"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default ResetPassword;
