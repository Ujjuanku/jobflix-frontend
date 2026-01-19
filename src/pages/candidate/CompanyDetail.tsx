// src/pages/candidate/CompanyDetail.tsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../services/apiClient';

type Company = {
  id: number;
  name: string;
  description: string | null;
  location: string | null;
  website: string | null;
  logoUrl?: string | null;
};

export default function CompanyDetail() {
  const { companyName } = useParams<{ companyName: string }>();

  const { data: company, isLoading, isError } = useQuery({
    queryKey: ['company', companyName],
    queryFn: async () => {
      const res = await apiClient.get<Company>(`/api/companies/${companyName}`);
      return res.data;
    },
    enabled: !!companyName,
  });

  if (isLoading) {
    return <p className="text-gray-400 px-6 py-12">Loading company details...</p>;
  }

  if (isError || !company) {
    return <p className="text-[#e50914] px-6 py-12">Failed to load company details.</p>;
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24"
    >
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-[#e50914] to-black flex items-center justify-center">
        {company.logoUrl ? (
          <motion.img
            src={company.logoUrl}
            alt={`${company.name} logo`}
            className="h-24 w-24 md:h-32 md:w-32 rounded-lg object-cover shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        ) : (
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-lg bg-white/20 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {company.name.charAt(0)}
          </div>
        )}
      </div>

      {/* Company Info */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto -mt-12 bg-white/10 dark:bg-black/30 backdrop-blur-md rounded-xl border border-white/10 p-6 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-white dark:text-black">{company.name}</h1>
        <p className="mt-2 text-gray-300 dark:text-gray-700">
          {company.description ?? 'No description available.'}
        </p>

        <div className="mt-4 space-y-2 text-sm">
          <p className="text-gray-400 dark:text-gray-600">
            📍 {company.location ?? 'Location not specified'}
          </p>
          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e50914] hover:underline"
            >
              🌐 {company.website}
            </a>
          )}
        </div>
      </motion.div>
    </motion.section>
  );
}
