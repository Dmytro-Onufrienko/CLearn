import { notFound } from "next/navigation";
import { SmokeRuntimes } from "./smoke-runtimes";

// Browser smoke tests (e2e/) drive the runtimes through this page. It exists only in builds made with
// NEXT_PUBLIC_CLEARN_SMOKE=1 (CI); everywhere else, including Vercel, it is a 404.
export default function SmokePage() {
  if (process.env.NEXT_PUBLIC_CLEARN_SMOKE !== "1") notFound();
  return <SmokeRuntimes />;
}
