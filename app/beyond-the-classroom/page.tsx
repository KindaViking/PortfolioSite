import type { Metadata } from "next";
import { ActivityNote } from "@/components/ActivityNote";
import { Board, PageTitle } from "@/components/board";
import { activities } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Beyond the classroom" };

export default function BeyondPage() {
  return (
    <Board>
      <PageTitle title="Beyond the classroom" line="Music and the communities I'm part of." />

      <div className="mt-14 flex flex-col gap-16">
        {activities.map((a, i) => (
          <ActivityNote key={a.title} a={a} i={i} />
        ))}
      </div>
    </Board>
  );
}
