import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeftIcon, EyeClosedIcon, EyeIcon } from "lucide-react";

import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";

import { registerUser } from "../../backend/auth/registerUser";

export default function SignUpForm() {
  const navigate = useNavigate();

  // ------------------------------
  // Form State
  // ------------------------------
  const [fname, setFname] = useState<string>("");
  const [lname, setLname] = useState<string>("");
  const [cin, setCin] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [birthDate, setBirthDate] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [isDoctor, setIsDoctor] = useState<boolean>(false);
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // ------------------------------
  // Submit Handler
  // ------------------------------
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!isChecked) {
      setErrorMsg("You must agree to Terms and Privacy Policy.");
      return;
    }

    if (!fname || !lname || !email || !password || !cin || !phone) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    if (isDoctor && !address) {
      setErrorMsg("Address is required for doctors.");
      return;
    }

    setErrorMsg("");
    setLoading(true);

    try {
      const { authUser } = await registerUser({
        cin,
        first_name: fname,
        last_name: lname,
        email,
        phone,
        gender,
        address: isDoctor ? address : null,
        birth_date: birthDate || null,
        password,
      });

      if (!authUser) throw new Error("Registration failed. Try again.");

      navigate("/dashboard");
    } catch (err: unknown) {
      if (err instanceof Error) setErrorMsg(err.message);
      else setErrorMsg("An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  }

  // ------------------------------
  // JSX
  // ------------------------------
  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2 no-scrollbar mb-25">
      <div className="w-full max-w-md mx-auto mb-5 sm:pt-10">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5 mr-2" />
          <p>Back to Home</p>
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-6">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign Up
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your details to create your account.
            </p>
          </div>

          {errorMsg && (
            <p className="mb-4 text-sm text-red-500 font-medium">{errorMsg}</p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-5">
              {/* First + Last Name */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label>First Name *</Label>
                  <Input
                    value={fname}
                    onChange={(e) => setFname(e.target.value)}
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <Label>Last Name *</Label>
                  <Input
                    value={lname}
                    onChange={(e) => setLname(e.target.value)}
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              {/* CIN + Phone */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label>CIN *</Label>
                  <Input
                    value={cin}
                    onChange={(e) => setCin(e.target.value)}
                    placeholder="CIN"
                  />
                </div>
                <div>
                  <Label>Phone *</Label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                  />
                </div>
              </div>

              {/* Gender + Birth Date */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label>Gender *</Label>
                  <select
                    className="w-full px-3 py-2 border rounded-lg dark:bg-dark dark:text-white"
                    value={gender}
                    onChange={(e) =>
                      setGender(e.target.value as "male" | "female")
                    }
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div>
                  <Label>Birth Date (optional)</Label>
                  <Input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Doctor Checkbox */}
              <div className="flex items-center gap-3">
                <Checkbox checked={isDoctor} onChange={setIsDoctor} />
                <span className="text-gray-800 dark:text-white/90">
                  Are you a Doctor?
                </span>
              </div>

              {/* Address (only when doctor) */}
              <div
                className={`transition-all duration-300 ${
                  isDoctor
                    ? "opacity-100 max-h-40"
                    : "opacity-0 max-h-0 overflow-hidden"
                }`}
              >
                <Label>Cabinet Address *</Label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your cabinet address"
                />
              </div>

              {/* Email */}
              <div>
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              {/* Password */}
              <div>
                <Label>Password *</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeIcon className="size-5 text-gray-500" />
                    ) : (
                      <EyeClosedIcon className="size-5 text-gray-500" />
                    )}
                  </span>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-center gap-3">
                <Checkbox checked={isChecked} onChange={setIsChecked} />
                <p className="text-gray-500 dark:text-gray-400">
                  I agree to the{" "}
                  <span className="font-medium text-gray-800 dark:text-white/90">
                    Terms and Conditions
                  </span>{" "}
                  and{" "}
                  <span className="font-medium text-gray-800 dark:text-white/90">
                    Privacy Policy
                  </span>
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white rounded-lg bg-brand-500 hover:bg-brand-600 disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>
            </div>
          </form>

          <div className="mt-5">
            <p className="text-sm text-center text-gray-700 dark:text-gray-400 sm:text-start">
              Already have an account?{" "}
              <Link to="/signin" className="text-brand-500 hover:text-brand-600">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
