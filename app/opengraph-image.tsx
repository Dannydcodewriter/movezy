import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The preview image shown when the site is shared on WhatsApp, Facebook,
// LinkedIn, iMessage, etc. Served at /opengraph-image.
export const alt = "MOVEZY: Movers & Cleaners Across Canada";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
	const logo = await readFile(join(process.cwd(), "public/images/logo-light.png"));
	const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: "0 90px",
					background: "linear-gradient(135deg, #0a1929 0%, #0D2347 55%, #1B3A6B 100%)",
					color: "white",
					fontFamily: "sans-serif",
				}}
			>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={logoSrc} width={366} height={132} alt="" style={{ marginBottom: 44 }} />
				<div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
					<span>Movers &amp; Cleaners</span>
					<span style={{ color: "#E8A020" }}>Across Canada</span>
				</div>
				<div style={{ fontSize: 30, marginTop: 30, color: "rgba(255,255,255,0.75)", display: "flex" }}>
					Move, clean, or both · Free quote in 30 minutes
				</div>
				<div style={{ position: "absolute", right: 90, bottom: 60, fontSize: 26, color: "#19C3A6", display: "flex" }}>
					movezy.ca
				</div>
			</div>
		),
		size,
	);
}
