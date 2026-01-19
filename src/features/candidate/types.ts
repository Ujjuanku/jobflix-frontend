export interface Job {
  id: number;
  title: string | null;
  description: string | null;
  location: string | null;
  salary: number | null;
  salaryText: string | null;
  company: string | null;
  workMode: string | null;
  postedAt: string;
  companyLogo: string | null;
}

export interface SearchParams {
  query: string;
  location?: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
}

export interface ApplicationResponse {
  applicationId: number;
  status: string;
}


export interface ApplicationPayload {
  jobId: number;
  userId: number;
  applicantName: string;
  applicantEmail: string;
  resumeFile?: File | null;
  coverLetter?: string | null;
}
