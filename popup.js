const btn = document.getElementById("toggleBtn");

// Load saved state
chrome.storage.sync.get(["enabled"], (data) => {
  const enabled = data.enabled ?? false;
  updateButton(enabled);
});

// Toggle ON/OFF
btn.addEventListener("click", () => {
  chrome.storage.sync.get(["enabled"], (data) => {
    const newState = !data.enabled;
    chrome.storage.sync.set({ enabled: newState });
    updateButton(newState);
  });
});

function updateButton(enabled) {
  btn.textContent = enabled ? "Blocker: ON" : "Blocker: OFF";
}
