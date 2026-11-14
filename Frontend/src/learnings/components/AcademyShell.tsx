import { AcademySidebar } from "@/learnings/components/AcademySidebar";
import { AcademyTopBar } from "@/learnings/components/AcademyTopBar";

/**
 * Persistent academy chrome: left rail + main column with a sticky search bar.
 * Every `/academy/*` route renders inside this shell.
 *
 * Breakpoints (see `structure/surfaces.ts`):
 * - Below xl → sheet nav (phone + iPad portrait / most tablets)
 * - xl and up → sticky rail (desktop + large landscape tablets)
 * Shell max-width caps ultrawide stretch; main always `min-w-0` for zoom.
 */
export function AcademyShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-(--academy-shell-max,112rem)">
      <AcademySidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AcademyTopBar />
        <main className="min-w-0 flex-1 overflow-x-clip pb-[max(3rem,env(safe-area-inset-bottom))]">
          {children}
        </main>
      </div>
    </div>
  );
}
