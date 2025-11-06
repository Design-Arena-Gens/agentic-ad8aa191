"use client";

import { useCallback } from "react";

type LaunchTarget = "google" | "chatgpt";

const TARGET_URLS: Record<LaunchTarget, string> = {
  google: "https://www.google.com/",
  chatgpt: "https://chat.openai.com/"
};

function openInNewTab(url: string) {
  const newWindow = window.open(url, "_blank", "noopener,noreferrer");
  if (newWindow) {
    newWindow.focus();
  }
}

export default function LaunchBoard() {
  const handleLaunch = useCallback((target: LaunchTarget) => {
    openInNewTab(TARGET_URLS[target]);
  }, []);

  return (
    <main className="wrapper">
      <header className="hero">
        <span className="eyebrow">Quick launch</span>
        <h1>One hub for Google and ChatGPT</h1>
        <p>
          Keep your research and conversations moving. Launch Google Search or jump straight into
          ChatGPT with a single click, no clutter or distractions.
        </p>
      </header>

      <section className="grid">
        <article className="card">
          <h2>Google Search</h2>
          <p>Open a fresh Google tab to discover information, news and resources instantly.</p>
          <button onClick={() => handleLaunch("google")}>Open Google</button>
          <a href={TARGET_URLS.google} rel="noopener noreferrer" target="_blank" className="cta">
            google.com
          </a>
        </article>

        <article className="card">
          <h2>ChatGPT</h2>
          <p>Continue your AI conversations or start a new thread right inside ChatGPT.</p>
          <button onClick={() => handleLaunch("chatgpt")}>Open ChatGPT</button>
          <a href={TARGET_URLS.chatgpt} rel="noopener noreferrer" target="_blank" className="cta">
            chat.openai.com
          </a>
        </article>
      </section>
    </main>
  );
}
