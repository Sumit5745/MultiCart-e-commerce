"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { AccountType } from "@/constants/constants";
import AccountTypeStep from "@/components/auth/AccountTypeStep";
import RegisterFormStep from "@/components/auth/RegisterFormStep";

export default function RegisterPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<AccountType | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-gradient-to-br from-gray-900 via-black to-gray-900 
    text-white p-6">

      <AnimatePresence mode="wait">
        {step === 1 && (
          <AccountTypeStep
            role={role}
            setRole={setRole}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && role && (
          <RegisterFormStep role={role} />
        )}
      </AnimatePresence>

    </div>
  );
}
