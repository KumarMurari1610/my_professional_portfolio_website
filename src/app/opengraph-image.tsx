import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} – ${profile.designation}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Static default Open Graph image built from profile data only. */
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
          padding: "80px",
          background: "#0d1117",
          color: "#e6edf3",
        }}
      >
        <div style={{ width: 96, height: 8, background: "#3b82f6", marginBottom: 40 }} />
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>{profile.name}</div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#9aa4af", lineHeight: 1.3 }}>
          {profile.designation}
        </div>
      </div>
    ),
    size,
  );
}
