import React from 'react';

export const SkeletonCard: React.FC = () => (
  <div className="surface-card animate-pulse p-5 sm:p-6" role="status" aria-label="콘텐츠를 불러오는 중">
    <span className="sr-only">콘텐츠를 불러오는 중...</span>
    <div className="h-4 w-28 rounded-full bg-subtle" />
    <div className="mt-5 h-7 w-2/3 rounded-xl bg-subtle" />
    <div className="mt-3 h-4 w-full rounded-full bg-subtle" />
    <div className="mt-2 h-4 w-5/6 rounded-full bg-subtle" />
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <div className="h-24 rounded-2xl bg-subtle" />
      <div className="h-24 rounded-2xl bg-subtle" />
    </div>
  </div>
);
