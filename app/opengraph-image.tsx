import { ImageResponse } from "next/og";

export const alt = "Bilqis Keysa Abiyana — Pelajar, Pemimpin, Pencerita";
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
          background: "#F2E9DA",
          color: "#231A13",
          padding: "54px 64px 44px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(35,26,19,0.4)",
            paddingTop: 18,
            fontFamily: "monospace",
            fontSize: 15,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>The Bilqis Review</span>
          <span>Portofolio — Ed. 01 / 2026</span>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 16,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: "#7B2D2A",
                marginBottom: 22,
              }}
            >
              Pelajar · Pemimpin · Pencerita
            </span>
            <span style={{ fontSize: 108, lineHeight: 0.86, letterSpacing: -5 }}>
              Bilqis Keysa
            </span>
            <span
              style={{
                fontSize: 108,
                lineHeight: 0.9,
                letterSpacing: -5,
                fontStyle: "italic",
                color: "#7B2D2A",
              }}
            >
              Abiyana
            </span>
          </div>

          <div
            style={{
              width: 210,
              height: 250,
              border: "1px solid rgba(35,26,19,0.45)",
              background: "#E8DCC7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "110px 110px 2px 2px",
            }}
          >
            <span style={{ fontSize: 52, fontStyle: "italic" }}>BKA</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(35,26,19,0.4)",
            paddingTop: 18,
            fontSize: 22,
            fontFamily: "Georgia, serif",
            color: "#4B3627",
          }}
        >
          <span style={{ maxWidth: 640 }}>
            Dari panggung seminar hingga barisan Pramuka.
          </span>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            SMAN 1 Gunungsindur · 2024—2027
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            right: 64,
            top: 120,
            width: 330,
            height: 330,
            borderRadius: "50%",
            border: "1px dashed rgba(166,107,61,0.55)",
          }}
        />
      </div>
    ),
    size,
  );
}
