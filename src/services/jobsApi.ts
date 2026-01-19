import axios from "axios";
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { Job } from "../features/candidate/types";

/* =========================
   Axios instance
   ========================= */
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/* =========================
   Page response
   ========================= */
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

/* =========================
   API functions
   ========================= */

export const fetchJobs = async (
  page = 0,
  size = 10
): Promise<PageResponse<Job>> => {
  const res = await api.get<PageResponse<Job>>("/jobs", {
    params: { page, size },
  });
  return res.data;
};

export const fetchJobById = async (id: number): Promise<Job> => {
  const res = await api.get<Job>(`/jobs/${id}`);
  return res.data;
};

export const searchJobs = async (
  keyword: string,
  page = 0,
  size = 10
): Promise<PageResponse<Job>> => {
  const res = await api.get<PageResponse<Job>>("/jobs/search", {
    params: { keyword, page, size },
  });
  return res.data;
};

export interface JobFilterParams {
  location?: string;
  workMode?: string;
  experienceLevel?: string;
  minSalary?: number;
  maxSalary?: number;
  page?: number;
  size?: number;
}

export const filterJobs = async (
  filters: JobFilterParams
): Promise<PageResponse<Job>> => {
  const res = await api.get<PageResponse<Job>>("/jobs/filter", {
    params: {
      location: filters.location,
      workMode: filters.workMode,
      experienceLevel: filters.experienceLevel,
      minSalary: filters.minSalary,
      maxSalary: filters.maxSalary,
      page: filters.page ?? 0,
      size: filters.size ?? 10,
    },
  });
  return res.data;
};

/* =========================
   React Query hooks
   ========================= */

export const useInfiniteJobs = (size = 10) =>
  useInfiniteQuery<PageResponse<Job>, Error>({
    queryKey: ["jobs"],
    queryFn: ({ pageParam = 0 }) =>
      fetchJobs(pageParam as number, size),
    getNextPageParam: (lastPage) =>
      lastPage.last ? undefined : lastPage.number + 1,
    initialPageParam: 0,
  });

export const useJob = (id?: number) =>
  useQuery<Job, Error>({
    queryKey: ["job", id],
    queryFn: () => fetchJobById(id as number),
    enabled: !!id,
  });

/* ✅ SEARCH HOOK (THIS FIXES YOUR ERROR) */
export const useSearchJobs = (keyword: string, size = 10) =>
  useInfiniteQuery<PageResponse<Job>, Error>({
    queryKey: ["search-jobs", keyword],
    queryFn: ({ pageParam = 0 }) =>
      searchJobs(keyword, pageParam as number, size),
    getNextPageParam: (lastPage) =>
      lastPage.last ? undefined : lastPage.number + 1,
    enabled: keyword.trim().length > 0,
    initialPageParam: 0,
  });

export default api;
