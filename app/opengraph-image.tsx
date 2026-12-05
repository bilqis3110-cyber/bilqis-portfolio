import { ImageResponse } from "next/og";

export const alt = "Bilqis Keysa Abiyana — Student Leader & Storyteller";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1a0508",
          color: "#f3e7d3",
          padding: "48px 60px 40px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -180,
            width: 560,
            height: 560,
            borderRadius: "50%",
            border: "1px solid rgba(201,139,139,0.25)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 20,
            top: -120,
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(90,15,27,0.7), transparent 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(243,231,211,0.25)",
            paddingTop: 16,
            fontFamily: "monospace",
            fontSize: 13,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "rgba(243,231,211,0.65)",
          }}
        >
          <span>Creative Portfolio</span>
          <span>Based in Gunungsindur, Indonesia</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#c98b8b",
              marginBottom: 14,
            }}
          >
            Student Leader &amp; Storyteller
          </span>
          <span
            style={{
              fontSize: 112,
              lineHeight: 0.82,
              letterSpacing: -5,
              color: "#f3e7d3",
            }}
          >
            BILQIS
          </span>
          <span
            style={{
              fontSize: 64,
              lineHeight: 1,
              letterSpacing: -2,
              fontStyle: "italic",
              color: "#c98b8b",
            }}
          >
            Keysa Abiyana
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(243,231,211,0.25)",
            paddingTop: 16,
            fontSize: 20,
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            color: "rgba(243,231,211,0.7)",
          }}
        >
          <span>Stories that move people.</span>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
              fontStyle: "normal",
              color: "rgba(243,231,211,0.45)",
            }}
          >
            Public Speaking · Leadership · Stories
          </span>
        </div>
      </div>
    ),
    size,
  );
}
