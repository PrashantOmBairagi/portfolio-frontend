import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Prashant Bairagi — Java Backend Engineer";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#08090B",
          color: "#F5F3EF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #2C2D33",
            paddingBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 10, height: 10, backgroundColor: "#EFC900" }} />
            <div
              style={{
                fontSize: 22,
                letterSpacing: "0.18em",
                color: "#A7A49B",
                fontFamily: "monospace",
              }}
            >
              JAVA / BACKEND
            </div>
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.18em",
              color: "#A7A49B",
              fontFamily: "monospace",
            }}
          >
            JABALPUR, IN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 104,
              color: "#F5F3EF",
              fontFamily: "Georgia, serif",
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
            }}
          >
            Prashant Bairagi
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 30,
              color: "#A7A49B",
              lineHeight: 1.5,
              maxWidth: 900,
            }}
          >
            Backends that don&apos;t go down on a Friday night.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2C2D33",
            paddingTop: 28,
            fontFamily: "monospace",
            fontSize: 22,
            color: "#5F5E58",
          }}
        >
          <div>SPRING BOOT · STATELESS JWT · DOCKER · AWS EC2</div>
          <div style={{ color: "#EFC900" }}>prashantbairagi.tech</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
