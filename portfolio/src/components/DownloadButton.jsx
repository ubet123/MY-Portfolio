import React from 'react';
import { FiDownload } from 'react-icons/fi';

const DownloadButton = ({ href, download }) => {
  return (
    <a
      href={href}
      download={download}
      className="group inline-flex w-full items-center justify-between gap-3 rounded-full bg-yellow-400/[0.12] px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-yellow-400 transition-colors duration-300 hover:bg-yellow-400 hover:text-black"
    >
      Download Resume
      <FiDownload className="text-base transition-transform duration-300 group-hover:translate-y-0.5" />
    </a>
  );
};

export default DownloadButton;
