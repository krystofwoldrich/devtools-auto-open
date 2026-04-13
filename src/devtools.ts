const STAGING_HOST = "agent--staging.expo.app";
const PROD_HOST = "agent.expo.dev";

const STAGING_HOME = "https://agent--staging.expo.app/";
const PROD_HOME = "https://agent.expo.dev/";

function hostMatches(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === STAGING_HOST || host === PROD_HOST;
  } catch {
    return false;
  }
}

function homeForHost(host: string): string | null {
  if (host === STAGING_HOST) return STAGING_HOME;
  if (host === PROD_HOST) return PROD_HOME;
  return null;
}

function maybeNavigateTabToHome(tabId: number, url: string): void {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return;
  }

  const home = homeForHost(parsed.hostname);
  if (!home) return;

  const homeUrl = new URL(home);
  if (parsed.origin !== homeUrl.origin) return;
  if (parsed.href === homeUrl.href) return;

  chrome.tabs.update(tabId, { url: home });
}

let agentPanelCreated = false;

function ensureAgentPanelForUrl(url: string): void {
  if (!hostMatches(url) || agentPanelCreated) return;

  agentPanelCreated = true;
  chrome.devtools.panels.create(
    "Expo Agent",
    "assets/panel-icon.png",
    "panel.html",
    (panel) => {
      panel.show();
    },
  );
}

function showAgentPanelWhenPossible(): void {
  chrome.devtools.inspectedWindow.eval(
    "location.href",
    {},
    (result, exceptionInfo) => {
      if (exceptionInfo.isError || exceptionInfo.isException) return;
      const pageUrl = result as unknown as string | undefined;
      if (typeof pageUrl !== "string") return;
      ensureAgentPanelForUrl(pageUrl);
    },
  );
}

chrome.devtools.network.onNavigated.addListener((url) => {
  const tabId = chrome.devtools.inspectedWindow.tabId;
  maybeNavigateTabToHome(tabId, url);
  ensureAgentPanelForUrl(url);
});

showAgentPanelWhenPossible();
