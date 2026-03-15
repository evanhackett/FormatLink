document.addEventListener("DOMContentLoaded", async () => {
  try {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab || !tab.url.startsWith("http")) {
      const message = "Cannot generate link on this page.";
      ["tiddlywiki", "markdown", "orgmode", "html"].forEach((id) => {
        document.getElementById(id).value = message;
        document.getElementById("copy-" + id.slice(0, 2)).disabled = true;
      });
      return;
    }

    const title = tab.title;
    const url = tab.url;

    const formats = {
      tiddlywiki: `[[${title}|${url}]]`,
      markdown: `[${title}](${url})`,
      orgmode: `[[${url}][${title}]]`,
      html: `<a href="${url}">${title}</a>`,
    };

    // Set textarea values
    for (const key in formats) {
      document.getElementById(key).value = formats[key];
    }

    // Attach copy buttons
    document.getElementById("copy-tw").addEventListener("click", () => {
      navigator.clipboard.writeText(formats.tiddlywiki);
    });
    document.getElementById("copy-md").addEventListener("click", () => {
      navigator.clipboard.writeText(formats.markdown);
    });
    document.getElementById("copy-org").addEventListener("click", () => {
      navigator.clipboard.writeText(formats.orgmode);
    });
    document.getElementById("copy-html").addEventListener("click", () => {
      navigator.clipboard.writeText(formats.html);
    });
  } catch (e) {
    console.error(e);
  }
});
