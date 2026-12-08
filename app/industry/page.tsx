import type { Metadata } from "next";
import { Board, FieldCard, PageTitle, Pin, Polaroid, Txt } from "@/components/board";
import { industry } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Professional & industry" };

export default function IndustryPage() {
  const cc = industry.careerConnect;
  return (
    <Board>
      <PageTitle
        title="Professional & industry"
        line="Career Connect, mock interviews and my conversations with employers."
      />

      <section className="mt-[52px] flex flex-wrap items-start gap-10">
        <div className="min-w-0 flex-[3_1_480px]">
          <FieldCard
            heading="Career Connect"
            rotate="-0.6deg"
            fields={[
              { label: "My expectations before the event", value: cc.expectations },
              { label: "What I learned about employers and residency opportunities", value: cc.learned },
              { label: "Conversations that stood out", value: cc.standout },
              { label: "Actions I'll take as a result", value: cc.actions },
            ]}
          />
        </div>
        <div className="min-w-0 flex-[2_1_320px]">
          <Polaroid alt={cc.photo.todo} rotate="2deg" />
        </div>
      </section>

      <section className="mt-16 flex flex-wrap items-start gap-10">
        <div
          className="idx flex-[0_1_340px] border-t-2 border-dashed border-[#b98d5f]"
          style={{ rotate: "-1.4deg", background: "#f0e4c6" }}
        >
          <Pin />
          <div className="field-label">Mock interviews</div>
          <p className="typed mt-2.5 mb-0 text-[17px] leading-[1.7]">
            {industry.mockInterviews.slots.map((s) => (
              <span key={s} className="block">
                {s}
              </span>
            ))}
          </p>
          <p className="mt-3 mb-0 text-[15px] leading-normal">
            <Txt value={industry.mockInterviews.note} />
          </p>
        </div>
      </section>
    </Board>
  );
}
