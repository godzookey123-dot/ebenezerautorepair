import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ebenezer Auto Repair | Honest Auto Repair in Port Chester, NY" },
      {
        name: "description",
        content:
          "Family-run auto repair shop in Port Chester, NY. Honest pricing, fast turnaround, and skilled workmanship. Diagnostics, brakes, engine work, and more.",
      },
      { property: "og:title", content: "Ebenezer Auto Repair | Honest Auto Repair in Port Chester, NY" },
      {
        property: "og:description",
        content:
          "Family-run auto repair shop in Port Chester, NY. Honest pricing, fast turnaround, and skilled workmanship.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
