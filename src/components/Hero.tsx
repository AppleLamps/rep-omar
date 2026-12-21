import Link from "next/link";
import { reviewedDate, reviewedISODate } from "@/lib/investigation";
import { Citations } from "./SourceLink";

export default function Hero() {
  return <header id="overview" className="gradient-bg dark-panel pb-12 pt-28 sm:pb-16 xl:pt-40">
    <div className="page-container">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.15em] text-red-200">
        <span>Follow the money</span><span className="text-slate-300">By Apple Lamps</span>
      </div>
      <h1 className="font-display mt-6 max-w-4xl text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">Ilhan Omar, Tim Mynett<br className="hidden sm:block" /> &amp; the Money Trail</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">On May 12, 2025, an accountant emailed Tim Mynett figures showing $9.37 million in company assets before debts. Two days later, Ilhan Omar signed a disclosure that put his interests in brackets totaling $6–30 million. In March 2026, she changed both values to “None.”</p>
      <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">On December 17, 2026, House Ethics released testimony revealing that the accounting firm repeatedly asked why related companies owed each other so much money. The congressional watchdog found strong evidence of inadvertent filing errors and recommended dismissal. The committee said its review continued.</p>
      <Citations ids={["accountantEmail", "original", "amendment", "reviewingCPA", "occ", "ethicsRelease"]} light />
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="#papertiger" className="primary-button">Read the CPA’s testimony <span aria-hidden="true">→</span></Link>
        <Link href="#transfers" className="inline-flex min-h-11 items-center text-sm font-semibold text-white underline underline-offset-4">The separate $11.25 million wires</Link>
      </div>
      <p className="mt-6 text-xs text-slate-300">Updated <time dateTime={reviewedISODate}>{reviewedDate}</time></p>
    </div>
  </header>;
}
