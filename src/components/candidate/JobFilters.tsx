import { motion } from "framer-motion";
import { useState } from "react";

export type JobFiltersValue = {
  location?: string;
  workMode?: string;
  experienceLevel?: string;
  minSalary?: number;
  maxSalary?: number;
};

type Props = {
  value: JobFiltersValue;
  onChange: (next: JobFiltersValue) => void;
  onReset?: () => void;
};

export default function JobFilters({ value, onChange, onReset }: Props) {
  const [local, setLocal] = useState<JobFiltersValue>(value);

  const update = (patch: Partial<JobFiltersValue>) => {
    const next = { ...local, ...patch };
    setLocal(next);
    onChange(next);
  };

  const reset = () => {
    const empty: JobFiltersValue = {};
    setLocal(empty);
    onChange(empty);
    onReset?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-5 shadow-lg"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {/* Location */}
        <input
          placeholder="Location"
          value={local.location ?? ""}
          onChange={(e) => update({ location: e.target.value || undefined })}
          className="rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        />

        {/* Work Mode */}
        <select
          value={local.workMode ?? ""}
          onChange={(e) => update({ workMode: e.target.value || undefined })}
          className="rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        >
          <option value="">Work Mode</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>

        {/* Experience */}
        <select
          value={local.experienceLevel ?? ""}
          onChange={(e) =>
            update({ experienceLevel: e.target.value || undefined })
          }
          className="rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        >
          <option value="">Experience</option>
          <option value="Junior">Junior</option>
          <option value="Mid">Mid</option>
          <option value="Senior">Senior</option>
          <option value="Lead">Lead</option>
        </select>

        {/* Min Salary */}
        <input
          type="number"
          placeholder="Min Salary"
          value={local.minSalary ?? ""}
          onChange={(e) =>
            update({
              minSalary: e.target.value
                ? Number(e.target.value)
                : undefined,
            })
          }
          className="rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        />

        {/* Max Salary */}
        <input
          type="number"
          placeholder="Max Salary"
          value={local.maxSalary ?? ""}
          onChange={(e) =>
            update({
              maxSalary: e.target.value
                ? Number(e.target.value)
                : undefined,
            })
          }
          className="rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        />
      </div>

      <div className="mt-4 flex justify-end gap-3">
        <button
          onClick={reset}
          className="px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white/20 transition"
        >
          Reset
        </button>
      </div>
    </motion.div>
  );
}
