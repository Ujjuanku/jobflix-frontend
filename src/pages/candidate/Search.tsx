import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSearchJobs } from "../../services/jobsApi";
import JobCard from "../../components/candidate/JobCard";
import Spinner from "../../components/common/Spinner";
import { Job } from "../../features/candidate/types";

export default function Search() {
  const [query, setQuery] = useState("");

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useSearchJobs(query, 10);

  /* 🔽 Infinite scroll */
  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 300 &&
        hasNextPage &&
        !isFetchingNextPage
      ) {
        fetchNextPage();
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const jobs: Job[] =
    data?.pages.flatMap((page) => page.content) ?? [];

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black px-6 py-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Search Bar */}
        <div className="sticky top-20 z-10 mb-10 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, companies, skills…"
            className="w-full rounded-lg bg-black/50 border border-white/10 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]"
          />
        </div>

        {/* States */}
        {isLoading && (
          <div className="flex justify-center mt-20">
            <Spinner />
          </div>
        )}

        {isError && (
          <div className="text-center text-red-500 mt-20">
            Failed to search jobs
          </div>
        )}

        {!isLoading && query && jobs.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            No jobs found for “{query}”
          </div>
        )}

        {/* Results */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salaryText ?? job.salary}
              companyLogo={job.companyLogo}
            />
          ))}
        </div>

        {isFetchingNextPage && (
          <div className="flex justify-center mt-12">
            <Spinner />
          </div>
        )}
      </div>
    </motion.div>
  );
}
