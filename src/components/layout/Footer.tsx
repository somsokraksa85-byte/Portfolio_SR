import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-black/10 px-6 py-8 text-center max-sm:pb-24 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
      © 2026 {site.name}. All rights reserved.
    </footer>
  );
}
