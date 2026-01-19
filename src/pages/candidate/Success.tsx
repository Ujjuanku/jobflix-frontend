import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-zinc-900 to-black px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="max-w-lg w-full text-center bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-10 shadow-xl">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mb-6"
        >
          <div className="mx-auto h-20 w-20 rounded-full bg-[#e50914] flex items-center justify-center text-white text-4xl">
            ✓
          </div>
        </motion.div>

        <h1 className="text-2xl font-bold text-white mb-2">
          Application Submitted
        </h1>

        <p className="text-gray-300 mb-8">
          Your application has been successfully sent.  
          The employer will contact you if you’re shortlisted.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/candidate/jobs")}
            className="px-6 py-3 rounded-lg bg-[#e50914] text-white font-semibold hover:bg-red-700 transition"
          >
            Browse More Jobs
          </button>

          <button
            onClick={() => navigate("/candidate/search")}
            className="px-6 py-3 rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white/20 transition"
          >
            Search Again
          </button>
        </div>
      </div>
    </motion.div>
  );
}
