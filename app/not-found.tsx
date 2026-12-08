import Link from "next/link";
import { Board, PageTitle } from "@/components/board";

export default function NotFound() {
  return (
    <Board>
      <PageTitle title="Page not found" line="That page isn't pinned to this board." />
      <Link href="/" className="ticket lift mt-10 inline-block" style={{ rotate: "-1.5deg" }}>
        Back home
      </Link>
    </Board>
  );
}
