import Link from 'next/link'

/** Points readers from a personal piece to the evidence-first outlook. Copy matches the home page card. */
export default function ResearchCompanionCard() {
  return (
    <Link
      href="/ai-commerce-2027"
      className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white/[0.03] border border-brand-gold/25 rounded-xl p-7 md:p-8 hover:border-brand-gold/50 transition-colors duration-200"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold mb-2">Flagship research</p>
        <h2 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-brand-link transition-colors duration-200">
          AI Commerce 2027
        </h2>
        <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-2xl">
          How the commerce operating model changes when software can act: nine shifts, the evidence behind them, and
          what remains unproven. Revised as new evidence arrives.
        </p>
      </div>
      <span className="text-[13px] font-semibold text-brand-link whitespace-nowrap">Read the outlook</span>
    </Link>
  )
}
