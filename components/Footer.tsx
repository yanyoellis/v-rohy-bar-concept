import DesignerCredit from "./DesignerCredit";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 py-7 text-paper/40 lg:px-10">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 text-xs uppercase tracking-[.2em]">
          <span>© {new Date().getFullYear()} V Rohy · Тернопіль</span>
          <span>Пий свідомо · Живи з характером</span>
        </div>
        <DesignerCredit />
      </div>
    </footer>
  );
}
