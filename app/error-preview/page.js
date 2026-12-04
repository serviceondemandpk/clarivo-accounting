"use client";

import ErrorPage from "../error";

export default function ErrorPreviewPage() {
  return <ErrorPage reset={() => window.location.reload()} />;
}
