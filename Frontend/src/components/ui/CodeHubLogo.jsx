/**
 * Bespoke CodeHub Brand Emblem & Logotype
 * An iconic geometric brand mark fusing code chevrons (< >) with a central collaborative hub nexus.
 */
export const CodeHubIcon = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
  >
    {/* Left Code Chevron (<) */}
    <path
      d="M8 6.5L3.5 12L8 17.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Right Code Chevron (>) */}
    <path
      d="M16 6.5L20.5 12L16 17.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Dynamic Hub Nexus Connection (Forward Slash with Center Synergy Node) */}
    <path
      d="M13.8 5L10.2 19"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.6"
    />

    {/* Central Hub Core */}
    <circle cx="12" cy="12" r="1.75" fill="currentColor" />
  </svg>
);

const CodeHubLogo = ({
  showText = true,
  iconSize = 20,
  textSize = 'text-xl md:text-2xl',
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Emblem Container */}
      <span className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-xl bg-black text-white dark:bg-neutral-900 dark:text-white border border-neutral-800 flex items-center justify-center shadow-sm hover:border-neutral-700 transition-colors group">
        <CodeHubIcon size={iconSize} className="group-hover:scale-105 transition-transform" />
      </span>

      {/* Brand Logotype */}
      {showText && (
        <span className={`${textSize} font-black tracking-tight font-tagline text-gray-900 dark:text-white flex items-center`}>
          <span>Code</span>
          <span className="text-gray-500 dark:text-gray-400">Hub</span>
        </span>
      )}
    </div>
  );
};

export default CodeHubLogo;
