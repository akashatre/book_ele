import { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ElectricianSignup = () => {
  const [step, setStep] = useState(1);
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    experience: "",
    speciality: "",
    hourlyRate: "",
    city: "",
    state: "",
    pincode: "",
    certificationFile: null,
    idProofFile: null,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: "" }); // clear error on change
  };

  const handleFile = (field, file) => {
    setForm({ ...form, [field]: file });
    setErrors({ ...errors, [field]: "" });
  };

  //  VALIDATIONS
  const validateStep1 = () => {
    let e = {};

    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.phone.trim()) e.phone = "Phone is required";

    if (!form.password.trim()) e.password = "Password is required";
    else if (form.password.length < 6)
      e.password = "Password must be at least 6 characters";

    if (!form.confirmPassword.trim())
      e.confirmPassword = "Confirm your password";
    else if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    if (!form.state.trim()) e.state = "State is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.pincode.trim()) e.pincode = "Pincode is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    let e = {};

    if (!form.experience.trim()) e.experience = "Experience field is required";

    if (!form.speciality.trim()) e.speciality = "Speciality is required";

    if (!form.hourlyRate.trim()) e.hourlyRate = "Hourly rate is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep3 = () => {
    let e = {};

    if (!form.certificationFile)
      e.certificationFile = "Certification upload is required";

    if (!form.idProofFile) e.idProofFile = "ID proof upload is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    // Validate step 1
    if (!validateStep1()) {
      setStep(1);
      toast.error("Please complete personal details");
      return;
    }

    // Validate step 2
    if (!validateStep2()) {
      setStep(2);
      toast.error("Please complete professional details");
      return;
    }

    // Validate step 3
    if (!validateStep3()) {
      setStep(3);
      toast.error("Please upload required documents");
      return;
    }

    // All validations passed — proceed with signup
    toast.success("Signup successful!");

    const userData = {
      name: form.fullName,
      email: form.email,
      role: "Electrician",
    };

    // Save to localStorage (for AuthContext)
    localStorage.setItem("token", "dummy-token");
    localStorage.setItem("user", JSON.stringify(userData));

    // Update AuthContext and navigate
    setUser(userData);
    navigate("/electrician/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex justify-center items-center p-5">
      <Card>
        <h2 className="text-2xl font-bold text-[#345B87] text-center mb-6">
          Electrician Registration
        </h2>

        {/* TAB HEADER */}
        <div className="flex justify-between mb-6 border-b border-[#CBDCEB] pb-2">
          {["Personal", "Professional", "Documents"].map((label, index) => (
            <button
              key={index}
              className={`font-semibold text-sm pb-2 transition ${
                step === index + 1
                  ? "text-[#345B87] border-b-2 border-[#345B87]"
                  : "text-[#6D94C5]"
              }`}
              onClick={() => setStep(index + 1)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* STEP 1 — PERSONAL DETAILS */}
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <Input
              label="Full Name"
              value={form.fullName}
              placeholder="Enter your full name"
              onChange={(e) => handleChange("fullName", e.target.value)}
              error={errors.fullName}
            />

            <Input
              label="Email"
              type="email"
              value={form.email}
              placeholder="Enter email"
              onChange={(e) => handleChange("email", e.target.value)}
              error={errors.email}
            />

            <Input
              label="Phone"
              value={form.phone}
              placeholder="Enter phone number"
              onChange={(e) => handleChange("phone", e.target.value)}
              error={errors.phone}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              error={errors.password}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              error={errors.confirmPassword}
            />

            <Input
              label="State"
              placeholder="Enter your state"
              value={form.state}
              onChange={(e) => handleChange("state", e.target.value)}
              error={errors.state}
            />

            <Input
              label="City"
              placeholder="Enter your city"
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              error={errors.city}
            />

            <Input
              label="Pincode"
              placeholder="Enter pincode"
              value={form.pincode}
              onChange={(e) => handleChange("pincode", e.target.value)}
              error={errors.pincode}
            />

            <Button
              title="Next"
              onClick={() => validateStep1() && setStep(2)}
            />
          </div>
        )}

        {/* STEP 2 — PROFESSIONAL DETAILS */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            <Input
              label="Years of Experience"
              value={form.experience}
              placeholder="E.g. 3 years"
              onChange={(e) => handleChange("experience", e.target.value)}
              error={errors.experience}
            />

            <Input
              label="Speciality"
              value={form.speciality}
              placeholder="Wiring, AC Repair, etc."
              onChange={(e) => handleChange("speciality", e.target.value)}
              error={errors.speciality}
            />

            <Input
              label="Hourly Rate (₹)"
              value={form.hourlyRate}
              placeholder="E.g. 300"
              onChange={(e) => handleChange("hourlyRate", e.target.value)}
              error={errors.hourlyRate}
            />

            <div className="flex gap-3 mt-3">
              <Button title="Back" filled={false} onClick={() => setStep(1)} />
              <Button
                title="Next"
                onClick={() => validateStep2() && setStep(3)}
              />
            </div>
          </div>
        )}

        {/* STEP 3 — DOCUMENT UPLOAD */}
        {step === 3 && (
          <div className="flex flex-col gap-5">
            <div>
              <label className="text-sm font-medium text-[#345B87] mb-1 block">
                Certification Document
              </label>
              <input
                type="file"
                accept=".pdf,.jpg,.png,.jpeg"
                onChange={(e) =>
                  handleFile("certificationFile", e.target.files[0])
                }
                className={`w-full border p-2 rounded-lg text-sm ${
                  errors.certificationFile
                    ? "border-red-500"
                    : "border-[#CBDCEB]"
                }`}
              />
              {errors.certificationFile && (
                <p className="text-red-600 text-xs">
                  {errors.certificationFile}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-[#345B87] mb-1 block">
                ID Proof (Aadhaar / PAN)
              </label>
              <input
                type="file"
                accept=".pdf,.jpg,.png,.jpeg"
                onChange={(e) => handleFile("idProofFile", e.target.files[0])}
                className={`w-full border p-2 rounded-lg text-sm ${
                  errors.idProofFile ? "border-red-500" : "border-[#CBDCEB]"
                }`}
              />
              {errors.idProofFile && (
                <p className="text-red-600 text-xs">{errors.idProofFile}</p>
              )}
            </div>

            <div className="flex gap-3 mt-3">
              <Button filled={false} title="Back" onClick={() => setStep(2)} />
              <Button
                title="Submit"
                onClick={() => validateStep3() && handleSubmit()}
              />
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ElectricianSignup;
