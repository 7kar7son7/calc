import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "DevStudioIT: free online calculators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["Loan", "VAT", "Salary", "BMI", "Fuel", "FX", "No signup", "Private"];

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
          padding: "70px 80px",
          background: "radial-gradient(circle at 20% 0%, #4c1d95 0%, #07060d 55%), #07060d",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #7c3aed 0%, #c026d3 50%, #f97316 100%)",
            }}
          >
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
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
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>DevStudioIT</div>
        </div>
        <div style={{ marginTop: 44, fontSize: 64, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, display: "flex", flexDirection: "column" }}>
          <span>16 free calculators.</span>
          <span style={{ backgroundImage: "linear-gradient(90deg, #a78bfa, #f472b6, #fb923c)", backgroundClip: "text", color: "transparent" }}>
            Instant. Private.
          </span>
        </div>
        <div style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {chips.map((c) => (
            <div key={c} style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.06)", fontSize: 22 }}>
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
