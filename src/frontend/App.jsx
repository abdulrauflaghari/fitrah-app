"use client";

import { usePathname } from "next/navigation";
import { MemoryRouter, useRoutes } from "react-router-dom";
import { routeConfig } from "./router.jsx";

function AppRoutes() {
  return useRoutes(routeConfig);
}

/**
 * Next.js owns the real URL (incl. next/link). React Router mirrors it via MemoryRouter
 * remounts when pathname changes — avoids BrowserRouter/document click interception.
 */
export default function App() {
  const pathname = usePathname() || "/";

  return (
    <MemoryRouter key={pathname} initialEntries={[pathname]} initialIndex={0}>
      <AppRoutes />
    </MemoryRouter>
  );
}