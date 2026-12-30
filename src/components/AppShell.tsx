import { Header, type Crumb } from "./Header";

type AppShellProps = {
  children: React.ReactNode;
  /** Trail after the Home button. Leave out on Home. */
  breadcrumb?: Crumb[];
  /** Run screens use the full window width; other pages are centred at 1240 px. */
  wide?: boolean;
};

export function AppShell({ children, breadcrumb, wide = false }: AppShellProps) {
  return (
    <>
      <Header breadcrumb={breadcrumb} />
      <main className={wide ? "px-7 pt-5 pb-7" : "mx-auto max-w-[1240px] px-7 pt-9 pb-10"}>
        {children}
      </main>
    </>
  );
}
