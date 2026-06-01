/* eslint-disable no-var, no-unused-vars */

var SplitLinkNavigator;

function install(data, reason) {}

function uninstall(data, reason) {}

async function startup({ id, version, resourceURI, rootURI }, reason) {
  Services.scriptloader.loadSubScript(`${rootURI}content/split-link-navigator.js`);
  SplitLinkNavigator = Zotero.SplitLinkNavigator;
  SplitLinkNavigator.init({ id, rootURI });
}

async function shutdown(data, reason) {
  if (reason === APP_SHUTDOWN || reason === ADDON_DISABLE) {
    if (SplitLinkNavigator) {
      SplitLinkNavigator.shutdown();
      SplitLinkNavigator = undefined;
    }
  }
}

function onMainWindowLoad({ window }, reason) {
  SplitLinkNavigator?.onMainWindowLoad(window);
}

function onMainWindowUnload({ window }, reason) {
  SplitLinkNavigator?.onMainWindowUnload(window);
}
