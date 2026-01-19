import { useMutation } from '@tanstack/react-query';
import { apiClient } from './apiClient';
import { ApplicationPayload, ApplicationResponse } from '../features/candidate/types';

export const useApply = () => {
  return useMutation<ApplicationResponse, Error, ApplicationPayload>({
    mutationFn: async (payload) => {
      const formData = new FormData();
      formData.append('jobId', String(payload.jobId));
      formData.append('userId', String(payload.userId));
      formData.append('applicantName', payload.applicantName);
      formData.append('applicantEmail', payload.applicantEmail);
      if (payload.resumeFile) formData.append('resume', payload.resumeFile);
      if (payload.coverLetter) formData.append('coverLetter', payload.coverLetter);

      const res = await apiClient.post<ApplicationResponse>('/applications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res.data;
    }
  });
};
