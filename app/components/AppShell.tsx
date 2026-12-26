"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import BottomNav from "./nav";

const Guard = dynamic(() => import("./GlobalSecurityGuard"), { ssr: false });

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/" || path === "/about" || path.startsWith("/study/")) return children;
  return <Guard><div className="flex-1 relative z-10 w-full">{children}</div><BottomNav /></Guard>;
}
