import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { login } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import Navbar from "../../components/common/Navbar";

/* -------------------- Validation -------------------- */

const LoginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

/* -------------------- Component -------------------- */

export default function Login() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.status);
  const error = useAppSelector((s) => s.auth.error);
  const navigate = useNavigate();

  const { register, handleSubmit, formState } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
  });

  useEffect(() => {
    if (status === "authenticated") {
      navigate("/candidate/jobs");
    }
  }, [status, navigate]);

  const onSubmit = (values: LoginFormValues) => {
    dispatch(login(values));
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-col">
      {/* fixed navbar at top */}
      <Navbar />

      {/* space equal to navbar height */}
      <div className="h-20" />

      {/* center login box */}
      <main className="flex-1 flex items-center justify-center px-4 pb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="
            w-full max-w-md 
            bg-white/5 
            backdrop-blur-xl 
            border border-white/10 
            rounded-xl 
            p-8 
            shadow-[0_10px_40px_rgba(0,0,0,0.5)]
          "
        >
          <h1 className="text-3xl mb-6 font-bold text-center">
            <span className="text-[#e50914]">Job</span>Flix Login
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* USERNAME */}
            <div>
              <input
                {...register("username")}
                placeholder="Username"
                className="
                  w-full px-4 py-3 rounded 
                  bg-[#1b1b1b] 
                  text-white placeholder-white/40 
                  ring-1 ring-white/10 
                  focus:ring-[#e50914] focus:ring-2
                "
              />
              {formState.errors.username && (
                <p className="text-[#e50914] text-sm mt-2">
                  {formState.errors.username.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <input
                {...register("password")}
                type="password"
                placeholder="Password"
                className="
                  w-full px-4 py-3 rounded 
                  bg-[#1b1b1b] 
                  text-white placeholder-white/40 
                  ring-1 ring-white/10 
                  focus:ring-[#e50914] focus:ring-2
                "
              />
              {formState.errors.password && (
                <p className="text-[#e50914] text-sm mt-2">
                  {formState.errors.password.message}
                </p>
              )}
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                className="
                  bg-[#2a0002]/40 border border-[#e50914]/40 
                  text-[#ff5a63] p-3 rounded text-sm
                "
              >
                {error}
              </div>
            )}

            <button
              disabled={formState.isSubmitting}
              className="
                w-full px-4 py-3 rounded 
                bg-[#e50914] text-white font-semibold 
                hover:bg-red-700 transition 
                disabled:opacity-60 flex justify-center
              "
            >
              {formState.isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white/50 border-t-transparent rounded-full animate-spin" />
              ) : (
                "Login"
              )}
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
