const blockedSites = [
  "youtube.com",
  "instagram.com",
  "facebook.com",
  "tiktok.com"
];
//wresdgfnvbsdzxvc cxzv 


chrome.storage.sync.get(["enabled"], (data) => {
  if (!data.enabled) return;

  const currentSite = window.location.hostname;

  blockedSites.forEach(site => {
    if (currentSite.includes(site)) {
      document.body.innerHTML = `
        <div style="
          display:flex;
          justify-content:center;
          align-items:center;
          height:100vh;
          font-size:24px;
          font-family:Arial;
        ">
          🚫 Stay Focused! This site is blocked.
        </div>
      `;
    }
  });
});
