export const showFontSize = () => {
  // biome-ignore lint/suspicious/noConsole: <explanation>
  console.log("Showing font sizes...");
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
      zIndex: 999999,
      pointerEvents: "none",
      fontFamily: "monospace",
    });

    document.body.appendChild(tag);
  });
};
