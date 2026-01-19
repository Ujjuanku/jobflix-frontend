import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useJob } from "../../services/jobsApi";
import Spinner from "../../components/common/Spinner";

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const jobId = Number(id);
  const { data: job, isLoading, isError } = useJob(jobId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Spinner />
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-red-500">
        Failed to load job details
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black px-6 py-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-6 mb-8">
          {job.companyLogo ? (
            <img
              src={job.companyLogo}
              alt={`${job.company ?? "Company"} logo`}
              className="h-16 w-16 rounded-lg object-cover shadow-md"
            />
          ) : (
            <div className="h-16 w-16 rounded-lg bg-white/20 flex items-center justify-center text-white text-xl font-bold">
              {(job.company ?? "C").charAt(0)}
            </div>
          )}

          <div>
            <h1 className="text-3xl font-bold text-white">
              {job.title ?? "Untitled Role"}
            </h1>
            <p className="text-gray-400 mt-1">
              {job.company ?? "Unknown Company"} •{" "}
              {job.location ?? "Location not specified"}
            </p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-8">
          {job.workMode && <span>🧭 {job.workMode}</span>}
          {job.salaryText && <span>💰 {job.salaryText}</span>}
        </div>

        {/* Description */}
        <div className="prose prose-invert max-w-none mb-12">
          <p>{job.description ?? "No description provided."}</p>
        </div>

        {/* CTA */}
        <div className="flex justify-end">
          <button
            onClick={() =>
              navigate(`/candidate/jobs/${job.id}/apply`)
            }
            className="px-6 py-3 rounded-lg bg-[#e50914] text-white font-semibold hover:bg-red-700 transition"
          >
            Apply Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
