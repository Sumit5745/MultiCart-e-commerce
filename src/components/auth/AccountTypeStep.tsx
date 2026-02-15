"use client";

import { motion } from "motion/react";
import { ACCOUNT_TYPES_ARRAY, AccountType } from "@/constants/constants";
import { TbPlayerTrackNext } from "react-icons/tb";

interface Props {
  role: AccountType | null;
  setRole: (role: AccountType) => void;
  onNext: () => void;
}

export default function AccountTypeStep({
  role,
  setRole,
  onNext,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg text-center bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-10 border border-white/20"
    >
      <h1 className="text-4xl font-bold mb-4 text-blue-400">
        Welcome to MultiCart
      </h1>

      <p className="text-gray-300 mb-6">
        Register with one of the following account types :
      </p>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {ACCOUNT_TYPES_ARRAY.map((item) => (
          <motion.div
            key={item.value}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setRole(item.value)}
            className={`p-4 rounded-xl border shadow-lg flex flex-col items-center cursor-pointer transition ${
              role === item.value
                ? "bg-blue-500/30 border-blue-400"
                : "bg-white/5 border-white/30 hover:bg-white/20"
            }`}
          >
            <span className="text-4xl mb-2">{item.icon}</span>
            <span className="text-sm font-medium">
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.97 }}
        disabled={!role}
        onClick={onNext}
        className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium flex items-center justify-center gap-2 w-full disabled:opacity-40"
      >
        Next
        <TbPlayerTrackNext size={20} />
      </motion.button>
    </motion.div>
  );
}
