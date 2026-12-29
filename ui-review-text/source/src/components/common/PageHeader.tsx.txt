import React from 'react';

interface PageHeaderProps {
  icon: React.ElementType;
  eyebrow: string;
  title: string;
  description: string;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  icon: Icon,
  eyebrow,
  title,
  description,
  aside,
  children,
}) => {
  return (
    <section className="premium-hero p-5 sm:p-7 lg:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-200">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white">
              <Icon className="h-4 w-4" />
            </span>
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-balance mt-4 text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-[15px]">
            {description}
          </p>
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
      {children && <div className="mt-5">{children}</div>}
    </section>
  );
};
