import React from 'react';

const SectionHeading = ({ index, label, title, accent, description, className = '' }) => (
  <div className={className}>
    <div className="flex items-center gap-4">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/12 font-mono text-[11px] font-medium text-yellow-400">
        {index}
      </span>
      <span className="eyebrow">{label}</span>
    </div>

    <h2 className="display mt-6 text-[clamp(2rem,5vw,3.25rem)]">
      {title}
      {accent && (
        <>
          {' '}
          <span className="text-yellow-400">{accent}</span>
        </>
      )}
    </h2>

    {description && (
      <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-gray-400 md:text-lg">{description}</p>
    )}
  </div>
);

export default SectionHeading;
