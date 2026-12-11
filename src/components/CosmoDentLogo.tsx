interface CosmoDentLogoMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * Highlighted COSMO DENT dental crest emblem crafted in:
 * Deep Navy (#102B46), Royal Blue (#2878D0), Ice Blue (#EAF4FA), White (#FFFFFF).
 */
export function CosmoDentLogoMark({
  className = 'w-11 h-11',
  variant = 'light',
}: CosmoDentLogoMarkProps) {
  const outerRingStroke = variant === 'dark' ? '#EAF4FA' : '#2878D0';
  const shieldFill = variant === 'dark' ? '#173C61' : '#102B46';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Ice Blue / Navy halo ring */}
      <circle
        cx="24"
        cy="24"
        r="22.5"
        fill={variant === 'dark' ? '#102B46' : '#EAF4FA'}
        stroke={outerRingStroke}
        strokeWidth="1.6"
      />

      {/* Sculpted architectural crest */}
      <path
        d="M24 5.5C15.6 5.5 10 10.4 10 19.4C10 29.5 16.5 37.2 24 39.5C31.5 37.2 38 29.5 38 19.4C38 10.4 32.4 5.5 24 5.5Z"
        fill={shieldFill}
        stroke="#2878D0"
        strokeWidth="1.5"
      />

      {/* Luminous sculpted tooth silhouette */}
      <path
        d="M19.1 14.8C16.8 14.8 15.4 16.6 15.4 19.2C15.4 22.4 17.1 25.3 18.2 29C18.6 30.4 19.5 31 20.3 31C21.2 31 21.8 29.7 22.3 27.8C22.7 26.4 23.2 25.8 24 25.8C24.8 25.8 25.3 26.4 25.7 27.8C26.2 29.7 26.8 31 27.7 31C28.5 31 29.4 30.4 29.8 29C30.9 25.3 32.6 22.4 32.6 19.2C32.6 16.6 31.2 14.8 28.9 14.8C27.3 14.8 25.9 15.7 24 15.7C22.1 15.7 20.7 14.8 19.1 14.8Z"
        fill="#FFFFFF"
      />

      {/* Confident natural smile curve */}
      <path
        d="M19.4 20.4C20.7 22 22.2 22.8 24 22.8C25.8 22.8 27.3 22 28.6 20.4"
        stroke="#2878D0"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Enamel radiance sparkle */}
      <path
        d="M32.4 10.4L33.2 12.6L35.4 13.4L33.2 14.2L32.4 16.4L31.6 14.2L29.4 13.4L31.6 12.6L32.4 10.4Z"
        fill="#EAF4FA"
      />
    </svg>
  );
}

interface CosmoDentBrandLockupProps {
  variant?: 'header' | 'footer' | 'hero';
}

export function CosmoDentBrandLockup({ variant = 'header' }: CosmoDentBrandLockupProps) {
  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-3.5">
        <CosmoDentLogoMark
          className="w-12 h-12 shrink-0 drop-shadow-[0_6px_16px_rgba(40,120,208,0.4)]"
          variant="dark"
        />
        <span className="flex flex-col leading-none">
          <span className="text-2xl font-extrabold tracking-[0.04em] text-white">
            COSMO <span className="text-[#5DA4F0]">DENT</span>
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#EAF4FA]/85">
            <span className="inline-block w-4 h-0.5 bg-[#2878D0] rounded-full" aria-hidden="true" />
            <span>HYDERABAD · DENTAL STUDIO</span>
          </span>
        </span>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-[#CBE0F0] shadow-[0_12px_28px_-14px_rgba(16,43,70,0.22)]">
        <CosmoDentLogoMark className="w-9 h-9 shrink-0" variant="light" />
        <span className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 text-xs sm:text-sm leading-tight">
          <span className="font-extrabold tracking-[0.06em] text-[#102B46] whitespace-nowrap">
            COSMO <span className="text-[#2878D0]">DENT</span>
          </span>
          <span className="hidden sm:inline-block w-px h-4 bg-[#CBE0F0]" aria-hidden="true" />
          <span className="font-semibold text-[#102B46]/75">
            Jubilee Hills &amp; Banjara Hills, Hyderabad
          </span>
        </span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 px-3 py-1.5 rounded-2xl bg-[#EAF4FA] border border-[#CBE0F0] shadow-[0_6px_18px_-10px_rgba(16,43,70,0.25)] transition-all hover:border-[#2878D0] hover:shadow-[0_8px_22px_-10px_rgba(40,120,208,0.35)]">
      <CosmoDentLogoMark className="w-10 h-10 shrink-0" variant="light" />
      <span className="flex flex-col leading-none">
        <span className="text-lg sm:text-xl font-extrabold tracking-[0.04em] text-[#102B46]">
          COSMO <span className="text-[#2878D0]">DENT</span>
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[9.5px] font-bold tracking-[0.16em] text-[#1D62B0]">
          <span className="inline-block w-3 h-0.5 bg-[#2878D0] rounded-full" aria-hidden="true" />
          <span>HYDERABAD</span>
        </span>
      </span>
    </span>
  );
}
