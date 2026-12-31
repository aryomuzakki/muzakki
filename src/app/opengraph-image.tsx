import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name}, ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          color: "#D4E9FC",
          backgroundImage: "linear-gradient(to top left, #083763, #020d18)",
        }}
      >
        <div style={{ fontSize: 76 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 42, marginTop: 24, color: "#50A3F2" }}>{siteConfig.jobTitle}</div>
        <div style={{ fontSize: 32, marginTop: 72, color: "#A5D0F8" }}>muzakki.id</div>
      </div>
    ),
    size,
  );
}
