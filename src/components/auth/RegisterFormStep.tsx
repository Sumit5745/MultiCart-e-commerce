"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { ClipLoader } from "react-spinners";
import toast from "react-hot-toast";
import axios from "axios";

import { AccountType } from "@/constants/constants";
import { USER_REGISTER_API } from "@/constants/api";

interface Props {
  role: AccountType;
}

const RegisterFormStep = ({ role }: Props) => {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const { name, email, password, confirmPassword } = form;

    const trimmedName = name.trim();
    const trimmedEmail = email.toLowerCase().trim();

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(USER_REGISTER_API, {
        name: trimmedName,
        email: trimmedEmail,
        password,
        confirmPassword,
        role,
      });

      toast.success(res.data.message);

      // Reset form cleanly
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setShowPassword(false);
      setShowConfirmPassword(false);

      router.push("/login");

    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20"
    >
      <h1 className="text-2xl font-semibold text-center mb-6 text-blue-300">
        Create your Account
      </h1>

      <form onSubmit={handleSignUp} className="flex flex-col gap-4">

        <input
          type="text"
          placeholder="Full Name"
          className="bg-white/10 border border-white/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your Email"
          className="bg-white/10 border border-white/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />

        {/* Password */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            className="w-full bg-white/10 border border-white/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="w-full bg-white/10 border border-white/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.confirmPassword}
            onChange={(e) =>
              handleChange("confirmPassword", e.target.value)
            }
          />
          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {showConfirmPassword ? (
              <FaEyeSlash />
            ) : (
              <FaEye />
            )}
          </button>
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={!loading ? { scale: 1.08 } : {}}
          whileTap={!loading ? { scale: 0.97 } : {}}
          className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium w-full disabled:opacity-50"
        >
          {loading ? (
            <ClipLoader size={20} color="white" />
          ) : (
            "Register Now"
          )}
        </motion.button>

        <div className="flex items-center my-3">
          <div className="flex-1 h-px bg-gray-600"></div>
          <span className="px-3 text-sm text-gray-400">
            or
          </span>
          <div className="flex-1 h-px bg-gray-600"></div>
        </div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-3 py-3 bg-white/10 hover:bg-white/20 border border-white/30 rounded-xl transition"
        >
          <FcGoogle size={20} />
          <span>Continue with Google</span>
        </motion.button>

        <p className="text-center text-sm mt-4 text-gray-400">
          Already have an account{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-400 hover:underline hover:text-blue-300 transition cursor-pointer"
          >
            SignIn
          </span>
        </p>

      </form>
    </motion.div>
  );
};

export default RegisterFormStep;
