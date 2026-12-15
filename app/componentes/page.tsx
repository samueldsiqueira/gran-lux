import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { STAGE_ICONS, STAGE_ICON_CATEGORIES } from "../../packages/stagekit/src/icons";

export const metadata: Metadata = {
  title: "StageKit – componentes de palco",
  description: "Catálogo da lib CSS de componentes de palco.",
};

const code: React.CSSProperties = {
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
  fontSize: "12px",
  background: "#f3f4f6",
  border: "1px solid #e5e7eb",
  borderRadius: "6px",
  padding: "2px 6px",
};

const snippet = `<link rel="stylesheet" href="/stagekit/stagekit.css">

<i class="sk sk-bateria"></i>
<i class="sk sk-lg sk-par-64" style="--sk-rotate: 90deg"></i>
<i class="sk sk-silhouette sk-guitarra" style="color: #e11d48"></i>

<span class="sk-item">
  <i class="sk sk-microfone"></i>
  <b class="sk-badge">5</b>
  <span class="sk-label">Voz</span>
</span>`;

export default function ComponentesPage() {
  return (
    // body do app tem overflow hidden; a rolagem fica neste contêiner.
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
    <main
      style={{
        maxWidth: "1040px",
        margin: "0 auto",
        padding: "32px 20px 64px",
        color: "#2b2f33",
      }}
    >
      <Link href="/" style={{ fontSize: "13px", color: "#6b7280" }}>
        ← Voltar ao mapa
      </Link>
      <h1 style={{ fontSize: "32px", fontWeight: 800, margin: "12px 0 4px" }}>
        StageKit
      </h1>
      <p style={{ color: "#6b7280", margin: "0 0 24px" }}>
        Componentes de palco em CSS, vista de cima. {STAGE_ICONS.length} ícones,
        um arquivo, sem JavaScript.
      </p>

      <section style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 8px" }}>
          Uso
        </h2>
        <pre
          style={{
            ...code,
            padding: "14px 16px",
            overflowX: "auto",
            lineHeight: 1.6,
          }}
        >
          {snippet}
        </pre>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "28px",
            marginTop: "16px",
          }}
        >
          <i className="sk sk-bateria" />
          <i
            className="sk sk-lg sk-par-64"
            style={{ "--sk-rotate": "90deg" } as React.CSSProperties}
          />
          <i
            className="sk sk-silhouette sk-guitarra"
            style={{ color: "#e11d48" }}
          />
          <span className="sk-item">
            <i className="sk sk-microfone" />
            <b className="sk-badge">5</b>
            <span className="sk-label">Voz</span>
          </span>
        </div>
        <p style={{ fontSize: "13px", color: "#6b7280", marginTop: "16px" }}>
          Tamanhos: <span style={code}>sk-sm</span> 24px,{" "}
          <span style={code}>sk-md</span> 36px, padrão 48px,{" "}
          <span style={code}>sk-lg</span> 72px, <span style={code}>sk-xl</span>{" "}
          128px, ou <span style={code}>--sk-size</span>. Giro:{" "}
          <span style={code}>--sk-rotate</span>. Cada ícone também existe como
          arquivo em <span style={code}>/stagekit/&lt;nome&gt;.svg</span>.
        </p>
      </section>

      {STAGE_ICON_CATEGORIES.map((category) => (
        <section key={category.key} style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px" }}>
            {category.label}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: "12px",
            }}
          >
            {STAGE_ICONS.filter((icon) => icon.category === category.key).map(
              (icon) => (
                <div
                  key={icon.key}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    padding: "16px 8px 12px",
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                  }}
                >
                  <i
                    className={`sk sk-xl sk-${icon.key}`}
                    role="img"
                    aria-label={icon.label}
                    style={{ "--sk-size": "96px" } as React.CSSProperties}
                  />
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>
                    {icon.label}
                  </div>
                  <span style={code}>sk-{icon.key}</span>
                </div>
              ),
            )}
          </div>
        </section>
      ))}
    </main>
    </div>
  );
}
