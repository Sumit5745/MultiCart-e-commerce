"use client";

import { motion, AnimatePresence } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { useRouter } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">

      <AnimatePresence mode="wait">
        <motion.div
          className="w-full max-w-md bg-white/10 backdrop-blur-md 
          rounded-2xl shadow-2xl p-8 border border-white/20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-semibold text-center mb-6 text-gray-100">
            Welcome Back to <span className="text-blue-400">MultiCart</span>
          </h1>

          <LoginForm />

          <div className="flex items-center my-3">
            <div className="flex-1 h-px bg-gray-600"></div>
            <span className="px-3 text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-600"></div>
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-3 py-3 
            bg-white/10 hover:bg-white/20 border border-white/30 rounded-xl transition w-full"
          >
            <FcGoogle size={20} />
            <span>Login with Google</span>
          </motion.button>

          <p className="text-center text-sm mt-4 text-gray-400">
            Don't have an account{" "}
            <span
              onClick={() => router.push("/register")}
              className="text-blue-400 hover:underline hover:text-blue-300 transition cursor-pointer"
            >
              SignUp
            </span>
          </p>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
