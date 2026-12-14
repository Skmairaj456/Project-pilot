import { motion, AnimatePresence } from 'framer-motion'
import RocketMark from './fx/RocketMark'

const EASE = [0.22, 1, 0.36, 1]

function Cell({ k, v, wide }) {
  return (
    <div className={`min-w-0 ${wide ? 'col-span-2' : ''}`}>
      <p className="fx-mono text-charcoal/70">{k}</p>
      <p className={`font-display font-medium text-[17px] tracking-tight truncate mt-1 transition-colors duration-300 ${v ? '' : 'text-charcoal/30'}`}>{v || '———'}</p>
    </div>
  )
}

/** Fills itself in as the visitor answers the booking form. Decorative: the form holds the real data. */
export default function BoardingPass({ name, company, goal, code, departure, step, cleared }) {
  return (
    <div className="pp-pass" aria-hidden="true">
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-display font-semibold text-[15px]"><RocketMark size={26} /> Boarding pass</span>
          <span className="fx-mono text-charcoal/70">PP-01</span>
        </div>
        <div className="flex items-center gap-5 mt-7">
          <span>
            <span className="fx-display text-[2.75rem] block">NOW</span>
            <span className="fx-mono text-charcoal/70">From</span>
          </span>
          <span className="relative flex-1 h-px mx-3 bg-[repeating-linear-gradient(90deg,#1a1a1a_0_4px,transparent_4px_10px)]">
            <motion.span
              className="absolute top-0 -mt-[15px] -ml-[15px] bg-cream rounded-full"
              initial={false}
              animate={{ left: cleared ? '100%' : `${((step - 1) / 3) * 100}%` }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <span className="block rotate-45"><RocketMark size={30} /></span>
            </motion.span>
          </span>
          <span className="text-right">
            <span className="fx-display text-[2.75rem] block">{code || '···'}</span>
            <span className="fx-mono text-charcoal/70">To</span>
          </span>
        </div>
      </div>
      <div className="pp-perf" />
      <div className="p-6 sm:p-7 grid grid-cols-2 gap-x-4 gap-y-5 relative">
        <Cell k="Passenger" v={name} />
        <Cell k="Company" v={company} />
        <Cell k="Flying to" v={goal} wide />
        <Cell k="Departure" v={departure} />
        {!cleared && <Cell k="Seat" v="1A, window" />}
        <AnimatePresence>
          {cleared && (
            <motion.span
              initial={{ scale: 2.2, opacity: 0, rotate: -4 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.5 }}
              className="absolute right-6 bottom-7 rounded-lg border-[3px] border-[#b4530b] text-[#b4530b] bg-cream/80 px-3 py-1 font-display font-bold tracking-tight text-[22px]"
            >
              CLEARED
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
