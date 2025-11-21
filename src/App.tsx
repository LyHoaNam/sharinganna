import { useState } from "react";

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [isShowing, setIsShowing] = useState(false);

  const handleShowFontSize = async () => {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab.id) return;

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const existing = document.querySelectorAll(".__fontSizeTag");
        existing.forEach((e) => {
          e.remove();
        });

        const allElements = document.body.querySelectorAll("*");

        allElements.forEach((el) => {
          const style = window.getComputedStyle(el);
          const fontSize = style.fontSize;

          if (!fontSize || fontSize === "0px") return;

          const tag = document.createElement("div");
          tag.className = "__fontSizeTag";
          tag.textContent = fontSize;

          Object.assign(tag.style, {
            position: "absolute",
            top: `${el.getBoundingClientRect().top + window.scrollY - 18}px`,
            left: `${el.getBoundingClientRect().left + window.scrollX}px`,
            background: "rgba(0,0,0,0.7)",
            color: "white",
            padding: "2px 4px",
            fontSize: "10px",
            borderRadius: "3px",
            zIndex: "999999",
            pointerEvents: "none",
            fontFamily: "monospace",
          });

          document.body.appendChild(tag);
        });
      },
    });

    setIsShowing(true);
  };

  const handleReset = async () => {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab.id) return;

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const existing = document.querySelectorAll(".__fontSizeTag");
        existing.forEach((e) => {
          e.remove();
        });
      },
    });

    setIsShowing(false);
  };

  return (
    <div style={{ width: "100%" }}>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 style={{ fontSize: "2em" }}>sharinganna's Tool</h1>
      <div className="card">
        <button type="button" onClick={handleShowFontSize} disabled={isShowing}>
          Show Font Sizes
        </button>
        <button type="button" onClick={handleReset} disabled={!isShowing}>
          Reset
        </button>
      </div>
      <p className="read-the-docs">Chrome Extension Side Panel</p>
    </div>
  );
}

export default App;
