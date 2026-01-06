export function ClientLogos() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">
      {/* AeroTech Industries */}
      <div className="grayscale opacity-40 hover:opacity-60 transition-opacity duration-150">
        <svg width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="36" height="36" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M20 12L28 28H12L20 12Z" fill="currentColor" />
          <text x="45" y="26" fontSize="18" fontWeight="700" fill="currentColor" fontFamily="system-ui">
            AeroTech
          </text>
        </svg>
      </div>

      {/* PharmaCore Global */}
      <div className="grayscale opacity-40 hover:opacity-60 transition-opacity duration-150">
        <svg width="160" height="40" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M20 8V32M8 20H32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <text x="45" y="26" fontSize="18" fontWeight="700" fill="currentColor" fontFamily="system-ui">
            PharmaCore
          </text>
        </svg>
      </div>

      {/* Precision Medical Systems */}
      <div className="grayscale opacity-40 hover:opacity-60 transition-opacity duration-150">
        <svg width="150" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="8" width="36" height="24" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="12" cy="20" r="4" fill="currentColor" />
          <circle cx="28" cy="20" r="4" fill="currentColor" />
          <text x="45" y="26" fontSize="18" fontWeight="700" fill="currentColor" fontFamily="system-ui">
            PrecisionMed
          </text>
        </svg>
      </div>

      {/* Industrial Dynamics */}
      <div className="grayscale opacity-40 hover:opacity-60 transition-opacity duration-150">
        <svg width="160" height="40" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4 32L12 8L20 32L28 8L36 32"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text x="45" y="26" fontSize="18" fontWeight="700" fill="currentColor" fontFamily="system-ui">
            IndDynamics
          </text>
        </svg>
      </div>
    </div>
  )
}
