import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

type Props = {
  id: number;
  title: string | null;
  company: string | null;
  location?: string | null;
  salary?: number | string | null;
  companyLogo?: string | null;
};

export default function JobCard({
  id,
  title,
  company,
  location,
  salary,
  companyLogo,
}: Props) {
  const [logoError, setLogoError] = useState(false);

  const avatarFallback = `https://ui-avatars.com/api/?name=${
    company?.replace(" ", "+") ?? "C"
  }&background=1D1D1D&color=fff&size=128`;

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="rounded-xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg overflow-hidden"
    >
      <Link
        to={`/candidate/jobs/${id}`}
        className="block p-6 focus:outline-none focus:ring-2 focus:ring-[#e50914]"
      >
        {/* Header */}
        <div className="flex items-center space-x-4 mb-4">
          {!logoError && companyLogo ? (
            <img
              src={companyLogo}
              alt={`${company ?? "Company"} logo`}
              className="h-12 w-12 rounded-md object-cover shadow-md"
              onError={() => setLogoError(true)} // <<< KEY FIX
            />
          ) : (
            <img
              src={avatarFallback}
              className="h-12 w-12 rounded-md object-cover shadow-md"
            />
          )}

          <div>
            <h2 className="text-lg font-semibold text-white">
              {title ?? "Untitled Role"}
            </h2>
            <p className="text-sm text-gray-400">
              {company ?? "Unknown Company"}
            </p>
          </div>
        </div>

        {/* Meta */}
        <div className="space-y-1 text-sm">
          <p className="text-gray-300">
            📍 {location ?? "Location not specified"}
          </p>
          {salary && (
            <p className="text-gray-400">
              💰{typeof salary === "number" ? salary.toLocaleString() : salary}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
