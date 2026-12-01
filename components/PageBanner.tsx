import FogTown from "@/components/FogTown";

// The strip at the top of inner pages: the same fog-bound street, moving slower.
export default function PageBanner({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="scene-in relative overflow-hidden">
        <FogTown speed={0.5} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(12_11_10/0.85)_0%,rgb(12_11_10/0.4)_55%,transparent_85%),linear-gradient(0deg,rgb(12_11_10/0.9)_0%,transparent_60%)]"
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-32 pb-12 sm:pt-40">
          {children}
          <h1 className="headline text-5xl text-bone sm:text-7xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-lg text-bone/85">{subtitle}</p>}
        </div>
      </section>
      <div className="grate" />
    </>
  );
}
