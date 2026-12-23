export type TopicName = "job" | "website" | "app" | "other";

/** Small smiling objects, one per contact choice. */
export default function TopicIcon({ name }: { name: TopicName }) {
  return (
    <svg aria-hidden viewBox="0 0 80 72" className="h-auto w-full">
      {name === "job" && (
        <>
          <path d="M28 20v-6q0-6 6-6h12q6 0 6 6v6" fill="none" stroke="#7c4a12" strokeWidth="6" />
          <rect x="8" y="18" width="64" height="48" rx="13" fill="#e79a35" />
          <path d="M8 31q0-13 13-13h38q13 0 13 13v3Q40 44 8 34Z" fill="#f6b95c" />
          <Face y={48} />
        </>
      )}
      {name === "website" && (
        <>
          <rect x="6" y="8" width="68" height="56" rx="12" fill="#fff" />
          <path d="M6 24v-4Q6 8 18 8h44q12 0 12 12v4Z" fill="#12968a" />
          <g fill="#fff">
            <circle cx="18" cy="16" r="3" />
            <circle cx="28" cy="16" r="3" />
          </g>
          <Face y={43} />
        </>
      )}
      {name === "app" && (
        <>
          <rect x="19" y="3" width="42" height="66" rx="12" fill="#3a5bd0" />
          <rect x="24" y="11" width="32" height="48" rx="7" fill="#fff" />
          <circle cx="40" cy="64" r="2.4" fill="#fff" />
          <Face y={34} />
        </>
      )}
      {name === "other" && (
        <>
          <path
            d="M40 6 50 25 71 28 56 43 59 64 40 54 21 64 24 43 9 28 30 25Z"
            fill="#ef6f8d"
            stroke="#ef6f8d"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <Face y={37} />
        </>
      )}
    </svg>
  );
}

function Face({ y }: { y: number }) {
  return (
    <g transform={`translate(40 ${y})`}>
      <circle cx="-9" r="3.2" fill="#2b1a1d" />
      <circle cx="9" r="3.2" fill="#2b1a1d" />
      <path d="M-4 4q4 5 8 0" fill="none" stroke="#2b1a1d" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}
