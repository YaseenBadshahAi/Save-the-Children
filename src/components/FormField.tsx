import React from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({ id, label, error, required, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-display font-medium text-[14px] text-[#111111]">
        {label}
        {required && <span className="text-[#E4002B] ml-1" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-[13px] font-medium text-[#B30022]">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputBaseClass =
  'w-full rounded-[12px] border border-[#E8E8E8] bg-white px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#6B6B6B] transition-colors focus:border-[#E4002B] focus:outline-none focus:ring-2 focus:ring-[#FF3B4F]/25 min-h-[46px]';
