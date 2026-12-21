import Link from "next/link";
import Hero from "@/components/Hero";
import UpdatesBanner from "@/components/UpdatesBanner";
import StatCards from "@/components/StatCards";
import TransferEvidence from "@/components/TransferEvidence";
import AccountingEvidence from "@/components/AccountingEvidence";
import PeopleSection from "@/components/PeopleSection";
import ReportSection from "@/components/ReportSection";
import SourcesSection from "@/components/SourcesSection";
import { Citations } from "@/components/SourceLink";

export default function Home() {
  return <main id="main-content" tabIndex={-1}>
    <Hero />
    <StatCards />
    <AccountingEvidence />
    <TransferEvidence />
    <PeopleSection />
    <ReportSection id="money" eyebrow="Before Rose Lake" title="Omar’s campaign paid about $2.9 million to Mynett’s firm">
      <div className="grid gap-5 md:grid-cols-2">
        <article className="profile-card"><h3 className="text-xl font-bold">The E Street Group payments</h3><p className="mt-3 text-sm leading-6 text-slate-700">Mynett’s business relationship with Omar’s campaign preceded the Rose Lake disclosures. Her campaign paid approximately $2.9 million to E Street Group, the political consultancy where he was a partner, according to reporting on campaign filings.</p><Citations ids={["campaign"]} /><div className="mt-5 border-t border-slate-200 pt-5"><h4 className="font-bold">The campaign-finance case closed in 2021</h4><p className="mt-3 text-sm leading-6 text-slate-700">The FEC voted 6–0 on December 2, 2021 to close MUR 7639. It found no reason to believe campaign money had been converted to personal use or payees improperly reported. It dismissed the disbursement-purpose allegation and directed amendments to purpose descriptions as needed.</p><Citations ids={["fec"]} /></div></article>
        <article className="profile-card"><h3 className="text-xl font-bold">Rose Lake put “legislation” in its sales pitch</h3><blockquote className="mt-4 border-l-4 border-red-700 pl-4 text-base font-medium leading-7 text-slate-900">“Our expertise includes structuring deals, legislation, mergers and acquisitions, debt restructuring and capital raising.”</blockquote><p className="mt-3 text-xs text-slate-600">Rose Lake website · archived May 6, 2024</p><Citations ids={["legislation"]} /><p className="mt-5 text-sm leading-6 text-slate-700">A congresswoman’s spouse helped build an investment firm that marketed legislative expertise alongside dealmaking. Its clients, fees and services deserve the same scrutiny as the income reported on her disclosure.</p></article>
      </div>
    </ReportSection>
    <ReportSection id="redflags" eyebrow="The business record" title="Investor lawsuits behind the investment pitch">
      <div className="grid gap-5 md:grid-cols-2">
        <article className="profile-card"><p className="eyebrow text-red-800">Cannabis ventures</p><h3 className="mt-3 text-xl font-bold">A disputed $3.5 million and a $1.2 million payoff</h3><p className="mt-3 text-sm leading-6 text-slate-700">In a December 2022 Minnesota complaint, investors alleged that roughly $3.5 million entrusted for cannabis ventures had not been deployed or returned as promised. The defendants included Hailer, eST Ventures and the Badlands entities. Mynett was mentioned in the complaint but was not a defendant.</p><p className="mt-3 text-sm leading-6 text-slate-700">The complaint challenged an explanation that funds were held by the Treasury’s Office of Foreign Assets Control. Reporting describes a 2023 settlement, a default and a final $1.2 million payoff in July 2024. The alleged OFAC hold was disputed; the cited records do not establish that OCI funded the payoff.</p><Citations ids={["cannabis", "reformer", "settlements", "followup"]} /></article>
        <article className="profile-card"><p className="eyebrow text-red-800">Wine venture</p><h3 className="mt-3 text-xl font-bold">A $300,000 investment and a promised 200% return</h3><p className="mt-3 text-sm leading-6 text-slate-700">The eStCru dispute centered on a reported promise of a 200% return within 18 months. After the investor’s $300,000 principal was returned, he sued for at least $780,000. Mynett and Hailer denied defrauding him.</p><p className="mt-3 text-sm leading-6 text-slate-700">The investor’s attorney later said the case settled and the agreed amount was paid; the suit was dropped in November 2024, according to reporting. On April 4, 2026, nine days after Omar amended the disclosures, eStCru filed its cancellation certificate, signed by Hailer.</p><Citations ids={["reformer", "followup", "winery"]} /></article>
      </div>
      <article className="profile-card mt-5">
        <p className="eyebrow text-red-800">July 2026 subpoena · Reported December 4–5, 2026</p>
        <h3 className="mt-3 text-xl font-bold">Federal prosecutors sought the cannabis case records</h3>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">A Washington prosecutor issued a grand jury subpoena to 605 Cannabis for records supporting the civil allegations and correspondence involving Mynett, Hailer and their associates. The Minnesota Star Tribune reported that an IRS special agent in Duluth handled the request.</p>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">Hailer said Mynett had no involvement in the deal. The reporting does not establish a connection to the inquiry into Omar’s disclosures or a criminal charge arising from the subpoena.</p>
        <Citations ids={["cannabisTimes", "cannabisTribune"]} />
      </article>
      <article className="mt-5 rounded-xl border border-red-200 bg-red-50 p-5 sm:p-7">
        <h3 className="text-xl font-bold">What did Rose Lake’s $60 billion claim measure?</h3>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">Rose Lake’s archived team page displayed “$60B” and “AUM” under “Unparalleled Experience.” On February 5, 2026, House Oversight Chairman James Comer demanded audited financial statements and regulatory filings from Mynett.</p>
        <Citations ids={["team", "oversight"]} />
        <p className="mt-4 max-w-3xl leading-7 text-slate-700">On May 6, 2026, the managing partner said Rose Lake Capital LLC had employed at most two people and was winding down after ceasing operations. The two founding partners began with equal shares, both of which later declined. The interview gives neither a final ownership split nor a dissolution date.</p>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">A firm’s own balance sheet cannot tell us how much client money it managed. Did the $60 billion represent assets under Rose Lake’s management or experience its advisers gained elsewhere?</p>
        <Citations ids={["partnerInterview", "accountantEmail"]} />
      </article>
    </ReportSection>
    <ReportSection id="status" eyebrow="December 17, 2026 · House Ethics" title="The watchdog voted to dismiss. The committee continued its review.">
      <div className="max-w-3xl space-y-4 leading-7 text-slate-700">
        <p>The Office of Congressional Conduct voted 5–1 on June 24, 2026 to recommend dismissal. The House Ethics Committee received the referral on August 12. News outlets reported the recommendation on September 9. On December 17, the committee published the report and six exhibits and said its own review continued.</p>
        <Citations ids={["ethicsRelease", "occ", "exhibits", "watchdogVote"]} />
        <h3 className="pt-3 text-xl font-bold text-slate-900">Who checked the figures before Omar signed?</h3>
        <p>In September 2025, Omar publicly dismissed criticism of the figures, saying they reflected the businesses as a whole. The watchdog said that defense itself pointed to a reporting error. The form called for the value of Mynett’s shares. She told investigators she left the business entries to her husband and counsel and would not have noticed the jump in Rose Lake’s reported value. The OCC found that Mynett had doubts about the figures but feared that challenging his accountant might look like an effort to influence them.</p>
        <p>The OCC notified Omar on February 27, 2026. She signed the amendments on March 26. The watchdog questioned the delay and her oversight of the filings, credited her cooperation and found strong evidence the errors were inadvertent. It did not establish knowing or willful misreporting.</p>
        <Citations ids={["occ", "amendment2023", "amendment"]} />
        <h3 className="pt-3 text-xl font-bold text-slate-900">The federal inquiries</h3>
        <p>On October 13, 2026, U.S. Attorney Jeanine Pirro confirmed that her office was investigating Omar’s financial disclosures. Axios reported that the October 12 home search concerned a separate immigration inquiry.</p>
        <Citations ids={["pirro", "federal"]} />
        <p>On December 11, a judge ordered more disclosure about safeguards for legislative materials during the search. The probable-cause affidavit remained sealed. The released records do not connect the search to the $11.25 million in OCI wires.</p>
        <Citations ids={["warrant", "warrantOrder"]} />
      </div>
      <p className="mt-5 text-sm"><Link href="/updates" className="source-link text-red-800">Dates, developments and corrections →</Link></p>
    </ReportSection>
    <ReportSection id="conflict" eyebrow="The accounting still owed to the public" title="Publish the accounts behind the disclosures." dark>
      <p className="mb-6 max-w-3xl text-base leading-7 text-slate-200">Omar signed the filings. Mynett held the disclosed business interests. Hailer gave the sworn account of the wires. Each should answer for the part of the record that bears their name.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          {title:"Which companies owed the money?",text:"Publish the year-end balances between related companies. Identify the parties, the underlying transactions and any subsequent payments or write-offs."},
          {title:"Which payments did Omar report?",text:"Reconcile the 2023 spouse wages with partnership distributions. Show the K-1 entries behind each company’s share of the $216,200 cited by counsel for 2024."},
          {title:"Where did the $11.25 million go?",text:"Release the transactions after OCI’s two wires to Rose Lake Inc., including any repayment, retained fee or onward transfer."},
          {title:"What supported the investment pitch?",text:"Document the assets behind the $60 billion figure and any business relationship between the two Rose Lake entities."},
        ].map(item => <article key={item.title} className="evidence-card"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p></article>)}
      </div>
      <p className="mt-6 max-w-3xl text-base leading-7 text-slate-200">A signed disclosure is supposed to let the public see a lawmaker’s financial interests. The email explains where the figures came from. The books would show what transactions produced them.</p>
      <Citations ids={["reviewingCPA", "amendment2023", "combinedIncome", "declaration", "oversight"]} light />
    </ReportSection>
    <div className="print-hidden bg-slate-50 py-5 sm:py-6"><div className="page-container"><UpdatesBanner /></div></div>
    <SourcesSection />
  </main>;
}
