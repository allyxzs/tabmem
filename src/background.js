chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("tabmem-housekeeping", { periodInMinutes: 60 * 24 });
});
chrome.action.onClicked.addListener(() => chrome.tabs.create({ url: chrome.runtime.getURL("dashboard.html") }));
chrome.runtime.onMessage.addListener((message, _sender, respond) => {
  if (message?.type === "OPEN_DASHBOARD") chrome.tabs.create({ url: chrome.runtime.getURL("dashboard.html") });
  if (message?.type === "GROUP_TABS") {
    (async () => {
      const groups = new Map();
      for (const tab of message.tabs || []) {
        if (!tab.id || !tab.groupLabel) continue;
        if (!groups.has(tab.groupLabel)) groups.set(tab.groupLabel, []);
        groups.get(tab.groupLabel).push(tab.id);
      }
      const colors = ["blue","cyan","green","yellow","orange","pink","purple","red"];
      let i = 0;
      for (const [label, ids] of groups) {
        if (!ids.length) continue;
        const groupId = await chrome.tabs.group({ tabIds: ids });
        await chrome.tabGroups.update(groupId, { title: label, color: colors[i++ % colors.length], collapsed: false });
      }
      respond({ ok: true, groups: groups.size });
    })().catch(error => respond({ ok: false, error: error.message }));
    return true;
  }
});