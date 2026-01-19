import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  applicantName: z.string().min(2, 'Name required'),
  applicantEmail: z.string().email('Valid email required'),
  coverLetter: z.string().max(5000).optional(),
  resume: z.any().optional(),
});

export type ApplyFormData = z.infer<typeof schema>;

export default function ApplyForm({ defaultValues, onSubmit } : {
  defaultValues?: Partial<ApplyFormData>;
  onSubmit: (data: ApplyFormData) => void;
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ApplyFormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-gray-900 p-6 rounded-lg">
      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Full Name</label>
        <input className="w-full bg-gray-800 text-white rounded px-3 py-2" {...register('applicantName')} />
        {errors.applicantName && <p className="text-brand-red mt-1">{errors.applicantName.message}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Email</label>
        <input className="w-full bg-gray-800 text-white rounded px-3 py-2" {...register('applicantEmail')} />
        {errors.applicantEmail && <p className="text-brand-red mt-1">{errors.applicantEmail.message}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Resume (PDF/DOC)</label>
        <input type="file" className="w-full text-white" {...register('resume')} />
      </div>
      <div className="mb-6">
        <label className="block text-gray-300 mb-1">Cover Letter</label>
        <textarea rows={6} className="w-full bg-gray-800 text-white rounded px-3 py-2" {...register('coverLetter')} />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-4 py-2 bg-brand-red text-white rounded"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  );
}
