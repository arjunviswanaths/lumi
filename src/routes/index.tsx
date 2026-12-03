import { createFileRoute } from "@tanstack/react-router";
import { StudioProvider } from "@/components/studio/context";
import { StudioShell } from "@/components/studio/shell";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <StudioProvider>
      <StudioShell />
    </StudioProvider>
  );
}
