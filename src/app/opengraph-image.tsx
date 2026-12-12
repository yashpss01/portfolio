import { ImageResponse } from "next/og";

export const alt =
  "Yash Pratap Singh Solanki — Software Engineer | Full-Stack Developer | AI/ML Enthusiast";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F2EB",
          color: "#141413",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #D6D1C5",
            paddingBottom: "20px",
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#474641",
          }}
        >
          <span style={{ fontWeight: 700, color: "#141413" }}>YASH.</span>
          <span>SOFTWARE ENGINEER / PUNE, INDIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
            }}
          >
            Building things for the
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                backgroundColor: "#C7DB64",
                color: "#141413",
                padding: "8px 22px 14px 22px",
                fontSize: 78,
                fontWeight: 600,
                lineHeight: 0.96,
                letterSpacing: "-0.04em",
              }}
            >
              digital world.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid #D6D1C5",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontSize: 26, fontWeight: 600 }}>
              Yash Pratap Singh Solanki
            </span>
            <span style={{ fontSize: 18, color: "#474641" }}>
              Full-Stack Engineering · Enterprise SaaS · Applied AI/ML
            </span>
          </div>
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#4A5A2B",
              fontWeight: 600,
            }}
          >
            TRUDOC · VERIFYSHIELD · ALTCRED
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
