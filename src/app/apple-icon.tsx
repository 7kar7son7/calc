import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          background: "linear-gradient(135deg, #7c3aed 0%, #c026d3 50%, #f97316 100%)",
        }}
      >
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="3.5" width="14" height="17" rx="2.2" stroke="white" strokeWidth="2" />
          <rect x="7.5" y="5.8" width="9" height="3.2" rx="0.8" fill="white" />
          <circle cx="8.6" cy="12.2" r="0.9" fill="white" />
          <circle cx="12" cy="12.2" r="0.9" fill="white" />
          <circle cx="15.4" cy="12.2" r="0.9" fill="white" />
          <circle cx="8.6" cy="15.4" r="0.9" fill="white" />
          <circle cx="12" cy="15.4" r="0.9" fill="white" />
          <rect x="14.5" y="14.5" width="1.8" height="4.2" rx="0.7" fill="white" />
        </svg>
      </div>
    ),
    size,
  );
}
