import React from 'react'

// Simple architecture diagram for Axiom Sales CRM, drawn from the stack named on
// the CV (React front end, Node.js + Express.js back end). Kept generic on purpose:
// the private details of the system are not published.
const Box = ({ x, y, w = 190, h = 74, title, sub, c }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="14" fill="#fff" stroke={c} strokeWidth="3" />
    <text x={x + w / 2} y={y + 33} textAnchor="middle" fontFamily="Karla, sans-serif" fontWeight="800" fontSize="19" fill="#1A1033">{title}</text>
    <text x={x + w / 2} y={y + 56} textAnchor="middle" fontFamily="Ubuntu Mono, monospace" fontSize="13" fill="#4a4560">{sub}</text>
  </g>
)

const Arrow = ({ x1, x2, y, label }) => (
  <g>
    <line x1={x1} y1={y} x2={x2 - 8} y2={y} stroke="#7B4DFF" strokeWidth="3" strokeLinecap="round" />
    <path d={`M${x2 - 14} ${y - 7} L${x2} ${y} L${x2 - 14} ${y + 7}`} fill="none" stroke="#7B4DFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x={(x1 + x2) / 2} y={y - 12} textAnchor="middle" fontFamily="Ubuntu Mono, monospace" fontSize="12" fill="#cfc8f0">{label}</text>
  </g>
)

export default function ArchDiagram() {
  return (
    <svg
      viewBox="0 0 760 150"
      role="img"
      aria-label="Architecture: the React front end sends requests to the Node.js and Express.js API, which reads and writes the database."
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <Box x={10} y={38} title="React front end" sub="sales workflows UI" c="#FF7A1A" />
      <Arrow x1={200} x2={285} y={75} label="requests" />
      <Box x={285} y={38} title="Express.js API" sub="Node.js back end" c="#7B4DFF" />
      <Arrow x1={475} x2={560} y={75} label="queries" />
      <Box x={560} y={38} w={190} title="Database" sub="private" c="#1FD1B0" />
    </svg>
  )
}
