document.addEventListener("DOMContentLoaded", async () => {
  const status = document.getElementById("status");

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.url.startsWith("http")) {
    status.textContent = "Page not supported";
    return;
  }

  const title = tab.title;
  const url = tab.url;

  const formats = {
    tw: `[[${title.replaceAll("|", "-")}|${url}]]`,
    md: `[${title}](${url})`,
    org: `[[${url}][${title}]]`,
    html: `<a href="${url}">${title}</a>`,
  };

  function flashButton(button) {
    const original = button.style.backgroundColor;
    button.style.backgroundColor = "#c8e6c9"; // light green flash
    setTimeout(() => {
      button.style.backgroundColor = original;
    }, 300);
  }

  function copyFormat(key, label, button) {
    navigator.clipboard.writeText(formats[key]);
    status.textContent = `Copied ${label}`;
    flashButton(button);

    // Auto-close popup after 0.5s (optional)
    setTimeout(() => {
      window.close();
    }, 500);
  }

  document.getElementById("tw").onclick = (e) =>
    copyFormat("tw", "TiddlyWiki", e.target);
  document.getElementById("md").onclick = (e) =>
    copyFormat("md", "Markdown", e.target);
  document.getElementById("org").onclick = (e) =>
    copyFormat("org", "Org Mode", e.target);
  document.getElementById("html").onclick = (e) =>
    copyFormat("html", "HTML", e.target);
});
