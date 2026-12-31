import { ResetDemoButton } from "./ResetDemoButton";

export function DemoBanner() {
  return (
    <aside
      aria-label="About this demo"
      className="flex h-11 items-center justify-center gap-2 border-b border-line bg-tint px-7 text-[13px] font-medium text-link"
    >
      <p>Demo with synthetic data. Not for clinical use.</p>
      <ResetDemoButton />
    </aside>
  );
}
