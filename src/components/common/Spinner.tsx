import React from 'react';

export default function Spinner() {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-brand-red border-solid"></div>
    </div>
  );
}
