import type { ReactNode } from "react";

/** Minimal shell so the capture route does not nest under the locale chrome. */
export default function HeroPosterCaptureLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#161B21" }}>{children}</body>
    </html>
  );
}
