import { ImageResponse } from "next/og";

export const alt = "Growth Lab، وكالة تسويق مصرية";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// الكلام إنجليزي بس: مولّد الصور مش بيوصل الحروف العربي صح.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 60,
          background: "#071229",
          color: "#fff",
        }}
      >
        <svg width="300" height="330" viewBox="0 0 300 330">
          <path d="M72 200h156l46 88a20 20 0 0 1-18 30H44a20 20 0 0 1-18-30z" fill="#ff7a1a" />
          <path
            d="M94 14h112M110 16v106L24 290a20 20 0 0 0 18 30h216a20 20 0 0 0 18-30L190 122V16"
            fill="none"
            stroke="#fff"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 124, fontWeight: 700, lineHeight: 1.1 }}>Growth Lab</div>
          <div style={{ fontSize: 44, color: "#ffb67f", marginTop: 16 }}>Marketing agency in Egypt</div>
        </div>
      </div>
    ),
    size,
  );
}
