import { ImageResponse } from "next/og";

export const alt = "TokenDiet cost report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ id: string }> }) {
  return new ImageResponse(<div style={{ background: "#0f172a", color: "white", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, width: "100%", height: "100%" }}><div style={{ color: "#818cf8", fontSize: 28 }}>TokenDiet report</div><div style={{ fontSize: 68, fontWeight: 800, marginTop: 24 }}>Spend less on every AI request.</div><div style={{ color: "#cbd5e1", fontSize: 26, marginTop: 28 }}>Report {(await params).id.slice(0, 8)}</div></div>, { ...size });
}
