const SIM = chrome.runtime.getURL("simulator.html");
const isHttp = (u) => /^https?:/i.test(u || "");

function openSim(url, index) {
  chrome.tabs.create({ url: SIM + "?url=" + encodeURIComponent(url), index });
}

chrome.action.onClicked.addListener((tab) => {
  openSim(isHttp(tab.url) ? tab.url : "http://localhost:8000/", tab.index + 1);
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: "sim-page", title: "Open page in Mobile Simulator", contexts: ["page"] });
    chrome.contextMenus.create({ id: "sim-link", title: "Open link in Mobile Simulator", contexts: ["link"] });
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const url = info.menuItemId === "sim-link" ? info.linkUrl : info.pageUrl;
  if (isHttp(url)) openSim(url, tab ? tab.index + 1 : undefined);
});
