import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#112b5b",
          backgroundImage:
            "radial-gradient(circle at 12% 8%, rgba(201,165,92,0.22), transparent 55%), radial-gradient(circle at 92% 95%, rgba(201,165,92,0.14), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#d9be85",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 40, height: 2, backgroundColor: "#d9be85" }} />
          Advocacia &amp; Consultoria Jurídica
        </div>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            fontSize: 84,
            color: "#f8f6f1",
            fontFamily: "serif",
            lineHeight: 1.05,
          }}
        >
          Samira Lourenço
        </div>
        <div
          style={{
            marginTop: 26,
            display: "flex",
            maxWidth: 820,
            fontSize: 30,
            color: "rgba(248,246,241,0.7)",
            lineHeight: 1.35,
          }}
        >
          Advocacia estratégica para conflitos complexos
        </div>
      </div>
    ),
    { ...size }
  );
}
