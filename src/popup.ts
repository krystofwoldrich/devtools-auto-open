const STAGING = "https://agent--staging.expo.app/";
const PROD = "https://agent.expo.dev/";

document.getElementById("open-staging")?.addEventListener("click", () => {
  void chrome.tabs.create({ url: STAGING });
  window.close();
});

document.getElementById("open-prod")?.addEventListener("click", () => {
  void chrome.tabs.create({ url: PROD });
  window.close();
});
