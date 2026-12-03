const randomButton = document.querySelector("#random-btn");
const randomOutput = document.querySelector("#random-out");
const copyButton = document.querySelector("#copy-btn");
const copyStatus = document.querySelector("#copy-status");
const command = document.querySelector("#cmd");

randomButton.addEventListener("click", () => {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  randomOutput.textContent = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(command.textContent.trim());
    copyStatus.textContent = "copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "selected; press Ctrl+C";
  }
});
