import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import JobCard from "../../components/candidate/JobCard";
import Spinner from "../../components/common/Spinner";
import JobFilters, {
  JobFiltersValue,
} from "../../components/candidate/JobFilters";
import {
  useInfiniteJobs,
  filterJobs,
  PageResponse,
} from "../../services/jobsApi";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Job } from "../../features/candidate/types";

const PAGE_SIZE = 10;

export default function JobList() {
  const [filters, setFilters] = useState<JobFiltersValue>({});

  const hasActiveFilters = useMemo(
    () => Object.values(filters).some((v) => v !== undefined && v !== ""),
    [filters]
  );

  /* ===============================
     Default jobs (no filters)
     =============================== */
  const jobsQuery = useInfiniteJobs(PAGE_SIZE);

  /* ===============================
     Filtered jobs
     =============================== */
  const filteredQuery = useInfiniteQuery<PageResponse<Job>, Error>({
    queryKey: ["filtered-jobs", filters],
    queryFn: ({ pageParam = 0 }) =>
      filterJobs({
        ...filters,
        page: pageParam as number,
        size: PAGE_SIZE,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.last ? undefined : lastPage.number + 1,
    enabled: hasActiveFilters,
    initialPageParam: 0,
  });

  const activeQuery = hasActiveFilters ? filteredQuery : jobsQuery;

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = activeQuery;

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
      <div className="max-w-7xl mx-auto space-y-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Find your next{" "}
          <span className="text-[#e50914]">dream job</span>
        </h1>

        {/* Filters */}
        <JobFilters
          value={filters}
          onChange={setFilters}
          onReset={() => setFilters({})}
        />

        {/* States */}
        {isLoading && (
          <div className="flex justify-center mt-20">
            <Spinner />
          </div>
        )}

        {isError && (
          <div className="text-center text-red-500 mt-20">
            Failed to load jobs
          </div>
        )}

        {!isLoading && jobs.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            No jobs match your filters
          </div>
        )}

        {/* Jobs Grid */}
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
