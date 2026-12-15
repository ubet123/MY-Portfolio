import React from 'react';
import { FiDownload } from 'react-icons/fi';

const DownloadButton = ({ href, download, label = 'Download Resume', fullWidth = true }) => {
  return (
    <a
      href={href}
      download={download}
      className={`group inline-flex items-center justify-between gap-3 rounded-full bg-yellow-400/[0.12] font-mono font-medium uppercase tracking-[0.18em] text-yellow-400 transition-colors duration-300 hover:bg-yellow-400 hover:text-black ${
        fullWidth ? 'w-full px-5 py-3.5 text-[11px]' : 'px-4 py-2 text-[10px]'
      }`}
    >
      {label}
      <FiDownload className={`${fullWidth ? 'text-base' : 'text-sm'} transition-transform duration-300 group-hover:translate-y-0.5`} />
    </a>
  );
};

export default DownloadButton;
