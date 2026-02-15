import { motion } from "motion/react";

interface Props {
  children: React.ReactNode;
  loading?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
}

const AuthButton = ({ children, loading, type = "button", onClick }: Props) => {
  return (
    <motion.button
      type={type}
      disabled={loading}
      whileHover={!loading ? { scale: 1.08 } : {}}
      whileTap={!loading ? { scale: 0.97 } : {}}
      onClick={onClick}
      className="mt-4 px-8 py-3 bg-blue-500 hover:bg-blue-600 
      rounded-xl font-medium w-full disabled:opacity-50"
    >
      {children}
    </motion.button>
  );
};

export default AuthButton;
