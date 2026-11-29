"use client";

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "Canvas", color: "CanvasText", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "2rem" }}>
          <section style={{ maxWidth: "36rem", textAlign: "center" }}>
            <p>Clarivo Accounting</p>
            <h1>We couldn’t load the site.</h1>
            <p>Please try again. If the problem continues, come back later.</p>
            <button onClick={() => reset()} style={{ padding: ".8rem 1.2rem", cursor: "pointer" }} type="button">Try again</button>
          </section>
        </main>
      </body>
    </html>
  );
}
