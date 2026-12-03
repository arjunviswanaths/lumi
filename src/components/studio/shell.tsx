import { Clapperboard, Coffee } from "lucide-react";
import { useStudio, type StudioApi } from "@/components/studio/context";
import { EditPanel, PublishPanel, RecordPanel, TakeList } from "@/components/studio/panels";
import { Stage } from "@/components/studio/stage";
import { Timeline } from "@/components/studio/timeline";
import type { Phase } from "@/lib/studio/types";

const PHASES: { id: Phase; label: string }[] = [
  { id: "record", label: "Record" },
  { id: "edit", label: "Edit" },
  { id: "publish", label: "Publish" },
];

function PhaseSwitch({ studio }: { studio: StudioApi }) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-md bg-raised p-1">
      {PHASES.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={studio.phase === item.id}
          className={`h-11 rounded-sm px-4 text-sm ${studio.phase === item.id ? "bg-surface text-fg" : "text-muted"}`}
          onClick={() => studio.setPhase(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function ActivePanel() {
  const studio = useStudio();
  if (studio.phase === "edit") return <EditPanel />;
  if (studio.phase === "publish") return <PublishPanel />;
  return <RecordPanel />;
}

export function StudioShell() {
  const studio = useStudio();

  return (
    <div className="studio-wash flex h-dvh flex-col text-fg">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface/80 px-3 lg:px-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-md bg-accent text-accent-ink">
            <Clapperboard className="size-4" />
          </span>
          <div className="leading-none">
            <h1 className="font-display text-xl leading-none italic">Lumi</h1>
            <p className="mt-1 text-xs text-muted">Open studio</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://buymeacoffee.com/arjunviswanaths"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buy me a coffee"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-line bg-raised px-3 text-sm text-fg"
          >
            <Coffee className="size-4" />
            <span className="hidden sm:inline">Buy me a coffee</span>
          </a>
          <div className="hidden lg:block">
            <PhaseSwitch studio={studio} />
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[272px_minmax(0,1fr)_320px] lg:overflow-hidden">
        <aside className="order-3 min-h-0 border-line lg:order-1 lg:overflow-y-auto lg:border-r">
          <TakeList />
        </aside>
        <main className="order-1 flex min-h-0 flex-col gap-3 p-3 lg:order-2 lg:overflow-y-auto">
          <Stage />
          <p className="min-h-5 text-sm text-pretty text-muted" aria-live="polite">
            {studio.status}
          </p>
          <Timeline />
        </main>
        <aside className="order-2 min-h-0 border-line lg:order-3 lg:overflow-y-auto lg:border-l">
          <ActivePanel />
        </aside>
      </div>

      <nav className="grid shrink-0 grid-cols-3 border-t border-line bg-surface lg:hidden">
        {PHASES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`h-14 text-sm ${studio.phase === item.id ? "text-accent" : "text-muted"}`}
            onClick={() => studio.setPhase(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
