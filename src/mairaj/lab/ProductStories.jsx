/**
 * ProductStories — interactive visual narratives.
 * Each story explains what problem the software solves.
 * No fake dashboards, tables, or template UI.
 */

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function StoryShell({ children, label, problem, accent = '#4F7CFF' }) {
  return (
    <div className="product-story" style={{ '--story-accent': accent }}>
      <div className="product-story__header">
        <span className="product-story__label" style={{ color: accent }}>{label}</span>
        <span className="product-story__problem">{problem}</span>
      </div>
      <div className="product-story__canvas">{children}</div>
    </div>
  )
}

function useStoryLoop(active, steps, interval = 2200) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setStep((s) => (s + 1) % steps), interval)
    return () => clearInterval(id)
  }, [active, steps, interval])
  return step
}

/* ── AI: intelligence surfaces from noise ── */
export function StoryAI({ compact = false }) {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.4 })
  const step = useStoryLoop(active, 3, 2400)

  const signals = [
    { x: 12, y: 18, hot: false }, { x: 28, y: 42, hot: false }, { x: 45, y: 22, hot: true },
    { x: 62, y: 55, hot: false }, { x: 78, y: 30, hot: true }, { x: 88, y: 48, hot: false },
    { x: 35, y: 68, hot: false }, { x: 55, y: 75, hot: true }, { x: 72, y: 62, hot: false },
  ]

  return (
    <div ref={ref} className={compact ? 'product-story--compact' : ''}>
      <StoryShell
        label="Pattern recognition"
        problem="Too many signals. Humans miss what matters."
        accent="#8b5cf6"
      >
        <svg viewBox="0 0 320 140" className="product-story__svg" aria-hidden>
          {signals.map((s, i) => (
            <motion.circle
              key={i}
              cx={`${s.x}%`}
              cy={`${s.y}%`}
              r={s.hot ? 5 : 3}
              fill={step >= 1 && s.hot ? '#8b5cf6' : 'rgba(255,255,255,0.15)'}
              animate={{
                opacity: step === 0 ? 0.4 : step === 1 && s.hot ? 1 : step === 2 && s.hot ? 1 : 0.25,
                scale: step >= 1 && s.hot ? [1, 1.3, 1] : 1,
              }}
              transition={{ duration: 0.5 }}
            />
          ))}
          {step >= 1 && (
            <motion.ellipse
              cx="55%" cy="45%" rx="28%" ry="32%"
              fill="none" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4 3"
              initial={{ opacity: 0 }} animate={{ opacity: step >= 1 ? 0.6 : 0 }}
            />
          )}
        </svg>
        <motion.div
          className="product-story__caption"
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
        >
          {step === 0 && 'Raw data — thousands of events per hour'}
          {step === 1 && 'Model detects high-intent cluster'}
          {step === 2 && 'Decision surfaced: contact these 3 accounts now'}
        </motion.div>
      </StoryShell>
    </div>
  )
}

/* ── ERP: systems working together ── */
const ERP_NODES = [
  { id: 'order', label: 'Order placed', x: 8 },
  { id: 'inventory', label: 'Stock reserved', x: 30 },
  { id: 'production', label: 'Production scheduled', x: 52 },
  { id: 'ship', label: 'Shipment dispatched', x: 74 },
]

export function StoryERP({ compact = false }) {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.4 })
  const step = useStoryLoop(active, 4, 2000)

  return (
    <div ref={ref} className={compact ? 'product-story--compact' : ''}>
      <StoryShell
        label="Unified operations"
        problem="Five tools. One order. Nothing connected."
        accent="#38bdf8"
      >
        <div className="product-story__flow">
          <div className="product-story__flow-track" />
          <motion.div
            className="product-story__flow-pulse"
            style={{ background: '#38bdf8' }}
            animate={{ left: `${ERP_NODES[step]?.x ?? 8}%` }}
            transition={{ duration: 0.6, ease }}
          />
          {ERP_NODES.map((node, i) => (
            <div
              key={node.id}
              className={`product-story__node ${i <= step ? 'product-story__node--active' : ''}`}
              style={{ left: `${node.x}%`, '--node-color': '#38bdf8' }}
            >
              <div className="product-story__node-dot" />
              <span className="product-story__node-label">{node.label}</span>
            </div>
          ))}
        </div>
        <motion.p className="product-story__caption" key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          One order updates inventory, production, and shipping — automatically.
        </motion.p>
      </StoryShell>
    </div>
  )
}

/* ── Automation: workflow executing ── */
const AUTO_STEPS = [
  { label: 'Email arrives', detail: 'Trigger fired' },
  { label: 'AI classifies', detail: 'Support · Priority high' },
  { label: 'Routes to team', detail: 'Assigned to billing' },
  { label: 'Resolved', detail: 'Customer notified' },
]

export function StoryAutomation({ compact = false }) {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.4 })
  const step = useStoryLoop(active, 4, 1800)

  return (
    <div ref={ref} className={compact ? 'product-story--compact' : ''}>
      <StoryShell
        label="Workflow execution"
        problem="People routing work that software should handle."
        accent="#4ade80"
      >
        <div className="product-story__pipeline">
          {AUTO_STEPS.map((s, i) => (
            <motion.div
              key={s.label}
              className={`product-story__step ${i === step ? 'product-story__step--running' : ''} ${i < step ? 'product-story__step--done' : ''}`}
              style={{ '--step-color': '#4ade80' }}
            >
              <div className="product-story__step-indicator">
                {i < step ? '✓' : i === step ? '●' : '○'}
              </div>
              <div>
                <p className="product-story__step-label">{s.label}</p>
                {(i === step || i < step) && (
                  <motion.p className="product-story__step-detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {s.detail}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </StoryShell>
    </div>
  )
}

/* ── Cloud: services communicating ── */
const CLOUD_NODES = [
  { id: 'client', label: 'Client', row: 0, col: 0 },
  { id: 'api', label: 'API Gateway', row: 0, col: 1 },
  { id: 'auth', label: 'Auth', row: 1, col: 1 },
  { id: 'service', label: 'Service', row: 0, col: 2 },
  { id: 'queue', label: 'Queue', row: 1, col: 2 },
  { id: 'worker', label: 'Worker', row: 0, col: 3 },
  { id: 'db', label: 'Database', row: 1, col: 3 },
]

const CLOUD_PATH = ['client', 'api', 'auth', 'api', 'service', 'queue', 'worker', 'db']

export function StoryCloud({ compact = false }) {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.4 })
  const [packetStep, setPacketStep] = useState(0)

  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setPacketStep((s) => (s + 1) % CLOUD_PATH.length), 700)
    return () => clearInterval(id)
  }, [active])

  const activeNode = CLOUD_PATH[packetStep]

  return (
    <div ref={ref} className={compact ? 'product-story--compact' : ''}>
      <StoryShell
        label="Service mesh"
        problem="Services that can't talk break at scale."
        accent="#f59e0b"
      >
        <div className="product-story__mesh">
          {CLOUD_NODES.map((node) => (
            <div
              key={node.id}
              className={`product-story__mesh-node ${activeNode === node.id ? 'product-story__mesh-node--active' : ''}`}
              style={{
                gridRow: node.row + 1,
                gridColumn: node.col + 1,
                '--node-color': '#f59e0b',
              }}
            >
              {node.label}
            </div>
          ))}
        </div>
        <p className="product-story__caption">
          {packetStep < 3 && 'Request enters gateway…'}
          {packetStep >= 3 && packetStep < 5 && 'Authenticated and routed…'}
          {packetStep >= 5 && 'Persisted and acknowledged.'}
        </p>
      </StoryShell>
    </div>
  )
}

/* ── SaaS: users interacting ── */
const SAAS_STAGES = [
  { user: 'A', action: 'Signs up', state: 'Trial started' },
  { user: 'A', action: 'Invites team', state: '2 members joined' },
  { user: 'B', action: 'Configures workspace', state: 'Pipeline live' },
  { user: 'C', action: 'First value', state: 'Report generated' },
]

export function StorySaaS({ compact = false }) {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.4 })
  const step = useStoryLoop(active, 4, 2200)

  return (
    <div ref={ref} className={compact ? 'product-story--compact' : ''}>
      <StoryShell
        label="User journey"
        problem="Software nobody adopts solves nothing."
        accent="#ec4899"
      >
        <div className="product-story__saas">
          <div className="product-story__saas-users">
            {['A', 'B', 'C'].map((u) => (
              <div
                key={u}
                className={`product-story__avatar ${SAAS_STAGES[step]?.user === u || (step >= 1 && u !== 'A') ? 'product-story__avatar--active' : ''}`}
                style={{ '--avatar-color': u === 'A' ? '#4F7CFF' : u === 'B' ? '#8b5cf6' : '#ec4899' }}
              >
                {u}
              </div>
            ))}
          </div>
          <motion.div className="product-story__saas-event" key={step} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ ease }}>
            <p className="product-story__saas-action">{SAAS_STAGES[step].action}</p>
            <p className="product-story__saas-state">{SAAS_STAGES[step].state}</p>
          </motion.div>
        </div>
      </StoryShell>
    </div>
  )
}

/* ── Engineering trace: one action through the stack ── */
const TRACE_STEPS = [
  { layer: 'Interface', event: 'User clicks Process Order' },
  { layer: 'Service', event: 'Validates inventory + pricing' },
  { layer: 'Data', event: 'Transaction committed' },
  { layer: 'Infrastructure', event: 'Notification dispatched' },
]

export function StoryEngineeringTrace() {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.35 })
  const step = useStoryLoop(active, 4, 2000)

  return (
    <div ref={ref}>
      <StoryShell
        label="Request trace"
        problem="Where does a click actually go?"
        accent="#4F7CFF"
      >
        <div className="product-story__trace">
          {TRACE_STEPS.map((t, i) => (
            <motion.div
              key={t.layer}
              className={`product-story__trace-row ${i === step ? 'product-story__trace-row--active' : ''} ${i < step ? 'product-story__trace-row--done' : ''}`}
            >
              <span className="product-story__trace-layer">{t.layer}</span>
              <span className="product-story__trace-event">{i <= step ? t.event : '—'}</span>
              {i === step && <motion.span className="product-story__trace-ping" animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 1.2, repeat: Infinity }} />}
            </motion.div>
          ))}
        </div>
      </StoryShell>
    </div>
  )
}

export const STORY_MAP = {
  ai: StoryAI,
  erp: StoryERP,
  auto: StoryAutomation,
  cloud: StoryCloud,
  saas: StorySaaS,
}
