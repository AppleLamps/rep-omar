import { financialData } from "@/lib/investigation";
import SourceLink, { Citations } from "./SourceLink";
import FinancialTable from "./FinancialTable";
import ReportSection from "./ReportSection";

const companyFigures = [
  { asset: "Rose Lake Capital LLC", assets: "$7,889,339", income: "−$28,328" },
  { asset: "eStCru LLC", assets: "$1,480,349", income: "$6,940" },
];

export default function AccountingEvidence() {
  return <ReportSection id="papertiger" eyebrow="Inside the December 17 release" title="Who owed money to whom?"
    intro="The CPA who reviewed the companies’ tax returns remembered large sums that related businesses owed one another. The accounting firm repeatedly asked what those balances represented. The CPA said the firm never got a satisfactory answer.">
    <figure className="border-l-4 border-red-700 bg-slate-50 p-5 sm:p-7">
      <blockquote className="font-display text-2xl font-bold leading-snug sm:text-3xl">“Will they ever get paid? I don’t know.”</blockquote>
      <figcaption className="mt-3 text-sm leading-6 text-slate-700">
        Reviewing CPA on the amounts due from related companies · April 24, 2026 · <SourceLink id="reviewingCPA">Exhibit 4, p. 201</SourceLink>
      </figcaption>
    </figure>
    <div className="mt-5 max-w-3xl space-y-4 leading-7 text-slate-700">
      <p>The CPA, identified as Witness 1, described the books from memory and said the returns would be needed to confirm the details. The testimony leaves open which companies owed the money, why they owed it and whether anyone collected it.</p>
      <p>The CPA also said nobody asked the firm to inflate either valuation or leave out liabilities. The Office of Congressional Conduct found strong evidence that the filing errors were inadvertent.</p>
      <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <SourceLink id="exhibits" page={195}>What the CPA recalled, pp. 195–196</SourceLink>
        <SourceLink id="exhibits" page={204}>Requests for details, pp. 204–205</SourceLink>
        <SourceLink id="exhibits" page={207}>CPA’s denial, pp. 207–209</SourceLink>
        <SourceLink id="occ" page={21}>OCC findings, ¶¶ 72–78</SourceLink>
      </p>
    </div>
    <h3 id="accountant-email" className="mt-10 text-2xl font-bold">The email behind the $6–30 million disclosure</h3>
    <p className="mt-3 max-w-3xl leading-7 text-slate-700">On May 5, 2025, Tim Mynett asked his accountant for figures for the congressional disclosure. On May 12, the accountant sent total assets and income from the companies’ 2024 returns. Two days later, Ilhan Omar signed a filing that put the two business interests in brackets totaling roughly $6–30 million.</p>
    <div className="mt-5 grid gap-5 md:grid-cols-2">
      {companyFigures.map(company => {
        const rows = financialData.filter(row => row.asset === company.asset);
        const original = rows.find(row => row.sourceId === "original")!;
        const amended = rows.find(row => row.sourceId === "amendment")!;
        return <article key={company.asset} className="profile-card">
          <h4 className="text-xl font-bold">{company.asset}</h4>
          <dl className="mt-4 space-y-4 text-sm tabular-nums">
            {[
              ["May 12, 2025 · Accountant’s email", "Company assets", company.assets, "Company income", company.income],
              ["May 14, 2025 · Original filing", "Reported asset value", original.value, "Partnership income", original.income],
              ["March 26, 2026 · Amended filing", "Reported asset value", amended.value, "Partnership income", amended.income],
            ].map(([date, assetLabel, value, incomeLabel, income]) =>
              <div key={date} className="border-t border-slate-200 pt-3">
                <dt className="mb-2 font-semibold text-red-800">{date}</dt>
                <dd className="flex flex-wrap justify-between gap-x-3 leading-6"><span>{assetLabel}</span><strong>{value}</strong></dd>
                <dd className="flex flex-wrap justify-between gap-x-3 leading-6"><span>{incomeLabel}</span><strong>{income}</strong></dd>
              </div>)}
          </dl>
        </article>;
      })}
    </div>
    <Citations ids={["accountantEmail", "original", "amendment"]} />
    <div className="mt-6 max-w-3xl space-y-4 leading-7 text-slate-700">
      <p>The email’s asset figures add up to <strong>$9,369,688</strong> before liabilities. To estimate the value of Mynett’s interests, the figures needed to account for the companies’ debts and his ownership shares. The OCC found that liabilities left his interests with negative values. Omar amended both her 2023 and 2024 disclosures on March 26, 2026.</p>
      <p>Rose Lake Capital’s managing partner told investigators that the LLC had more than $11 million in liabilities in 2024. Against $7,889,339 in assets, that implies a shortfall of more than $3.11 million. The testimony does not identify the creditors behind that total.</p>
      <Citations ids={["liabilities", "occ", "amendment2023", "amendment"]} />
      <h3 className="pt-3 text-xl font-bold text-slate-900">What did Mynett earn from Rose Lake?</h3>
      <p>The accountant’s email listed a $28,328 loss for Rose Lake Capital. The disclosure asked how much income Mynett received from his interest. Those are different figures. Mynett told investigators his lawyer spotted the problem after reviewing his Schedule K-1 forms, which report a partner’s share of tax items.</p>
      <p>The amended filing puts Mynett’s Rose Lake partnership income at <strong>$100,001–$1,000,000</strong>. Omar’s lawyer put his income from both companies combined at $216,200, according to the Minnesota Star Tribune. The public exhibits omit the K-1s, leaving the precise split unverified.</p>
      <Citations ids={["mynettInterview", "combinedIncome", "amendment"]} />
    </div>
    <h3 id="filings" className="mb-4 mt-10 text-xl font-bold">Schedule A · Business interests and partnership income</h3>
    <FinancialTable />
    <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-700">Omar’s <SourceLink id="annual">2025 report</SourceLink>, filed May 13, 2026, again lists both values as “None,” no Rose Lake partnership income and $201–$1,000 from eStCru.</p>
    <article id="spouse-wages" className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
      <h3 className="text-xl font-bold">Schedule C · Two wage sources added for 2023</h3>
      <p className="mt-3 max-w-3xl leading-7 text-slate-700">The <SourceLink id="annual2023" page={3}>original 2023 filing</SourceLink> listed no earned income on Schedule C. The <SourceLink id="amendment2023" page={3}>2023 amendment</SourceLink> added both eStCru LLC and Rose Lake Capital LLC under “Spouse Wages.” Both amounts read “N/A,” which <SourceLink id="spouseGuide">House instructions allow</SourceLink> for spousal earnings.</p>
      <p className="mt-3 max-w-3xl leading-7 text-slate-700">Discussing eStCru and 2023, <SourceLink id="exhibits" page={72}>the managing partner recalled</SourceLink> distributions and no W-2s. Which payments do the wage entries describe? The forms alone do not show that Mynett received separate payments in addition to the partnership income.</p>
    </article>
  </ReportSection>;
}
