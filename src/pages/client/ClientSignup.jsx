import { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ClientSignup = () => {
  const { setUser } = useAuth();
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    state: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: "" });
  };

  // VALIDATION (Step-wise)
  const validateStep1 = () => {
    let e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.password.trim()) e.password = "Password is required";
    if (form.password.length < 6)
      e.password = "Password must be at least 6 characters";
    if (!form.confirmPassword.trim())
      e.confirmPassword = "Confirm your password";
    if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    let e = {};
    if (!form.state.trim()) e.state = "State is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.pincode.trim()) e.pincode = "Pincode is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    toast.success("Signup successful!");
    const userData = {
      name: form.name,
      email: form.email,
      role: "Client",
    };

    // Save to localStorage (if your AuthContext uses it)
    localStorage.setItem("token", "dummy-token");
    localStorage.setItem("user", JSON.stringify(userData));

    // Update AuthContext
    setUser(userData);
    navigate("/client/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex justify-center items-center p-5">
      <Card>
        <h2 className="text-2xl font-bold text-[#345B87] mb-6 text-center">
          Create Client Account
        </h2>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <Input
              label="Full Name"
              value={form.name}
              placeholder="Enter your name"
              onChange={(e) => handleChange("name", e.target.value)}
              error={errors.name}
            />

            <Input
              label="Email"
              type="email"
              value={form.email}
              placeholder="Enter your email"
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

            <Button
              title="Next"
              onClick={() => validateStep1() && setStep(2)}
            />
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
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

            <div className="flex gap-3 mt-2">
              <Button title="Back" filled={false} onClick={() => setStep(1)} />
              <Button
                title="Next"
                onClick={() => validateStep2() && setStep(3)}
              />
            </div>
          </div>
        )}

        {/* STEP 3 – Summary */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-[#345B87] font-semibold mb-2">
              Review Details
            </h3>

            <div className="bg-[#CBDCEB] p-4 rounded-lg text-[#345B87]">
              <p>
                <strong>Name:</strong> {form.name}
              </p>
              <p>
                <strong>Email:</strong> {form.email}
              </p>
              <p>
                <strong>Phone:</strong> {form.phone}
              </p>
              <p>
                <strong>State:</strong> {form.state}
              </p>
              <p>
                <strong>City:</strong> {form.city}
              </p>
              <p>
                <strong>Pincode:</strong> {form.pincode}
              </p>
            </div>

            <div className="flex gap-3 mt-2">
              <Button filled={false} title="Back" onClick={() => setStep(2)} />
              <Button title="Submit" onClick={handleSubmit} />
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ClientSignup;
