import { motion } from 'framer-motion'

export default function ArchitectureDiagram({ nodes, active }) {
  return (
    <div className="w-full max-w-xs mx-auto">
      <svg viewBox="0 0 280 200" className="w-full h-auto" aria-hidden>
        {nodes.map((_, i) =>
          i < nodes.length - 1 ? (
            <motion.line
              key={`l-${i}`}
              x1={140}
              y1={28 + i * 44}
              x2={140}
              y2={28 + (i + 1) * 44}
              stroke="#c9b896"
              strokeOpacity={active ? 0.5 : 0.2}
              strokeWidth={1}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            />
          ) : null
        )}
        {nodes.map((node, i) => (
          <motion.g key={node} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <rect x={40} y={12 + i * 44} width={200} height={32} rx={6} fill="rgba(255,255,255,0.6)" stroke="rgba(26,26,26,0.08)" strokeWidth={1} />
            <text x={140} y={33 + i * 44} textAnchor="middle" fill="#2d2d2d" fontSize="10" fontFamily="ui-monospace, monospace">{node}</text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
