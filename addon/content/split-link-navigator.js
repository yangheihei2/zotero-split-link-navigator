/* eslint-disable no-var, no-unused-vars */

/**
 * Split Link Navigator
 *
 * When Zotero's native vertical split view is active, lets the user designate
 * one pane as "main". Internal link clicks in the main pane navigate the
 * secondary pane instead, keeping the main reading position fixed.
 */

var SplitLinkNavigator = {
  PLUGIN_ID: "split-link-navigator@zotero-link.dev",
  rootURI: null,

  /** @type {Map<string, { mainPane: 'primary' | 'secondary' | null }>} */
  tabStates: new Map(),

  /** @type {WeakMap<object, { originalNavigate: Function, pane: string, tabID: string }>} */
  hookedViews: new WeakMap(),

  _contextMenuHandler: null,
  _notifierID: null,

  init({ id, rootURI }) {
    this.rootURI = rootURI;
    this._contextMenuHandler = this._onCreateViewContextMenu.bind(this);
    Zotero.Reader.registerEventListener(
      "createViewContextMenu",
      this._contextMenuHandler,
      this.PLUGIN_ID,
    );

    this._notifierID = Zotero.Notifier.registerObserver(
      this,
      ["tab"],
      "split-link-navigator",
    );

    for (const reader of Zotero.Reader._readers) {
      this.ensureHooks(reader);
    }
  },

  shutdown() {
    if (this._contextMenuHandler) {
      Zotero.Reader.unregisterEventListener(
        "createViewContextMenu",
        this._contextMenuHandler,
      );
      this._contextMenuHandler = null;
    }

    if (this._notifierID) {
      Zotero.Notifier.unregisterObserver(this._notifierID);
      this._notifierID = null;
    }

    for (const reader of Zotero.Reader._readers) {
      this.removeHooks(reader);
    }
    this.tabStates.clear();
  },

  onMainWindowLoad(_window) {
    for (const reader of Zotero.Reader._readers) {
      this.ensureHooks(reader);
    }
  },

  onMainWindowUnload(_window) {},

  notify(_event, _type, _ids, _extraData) {
    for (const reader of Zotero.Reader._readers) {
      this.ensureHooks(reader);
    }
  },

  getString(key) {
    const locale = Zotero.locale || "en-US";
    const isZh = locale.startsWith("zh");
    const strings = {
      "set-main-pane": isZh ? "设为主屏" : "Set as Main Pane",
      "clear-main-pane": isZh ? "取消主屏" : "Clear Main Pane",
      "menu-separator-label": isZh
        ? "分屏链接导航"
        : "Split Link Navigator",
    };
    return strings[key] || key;
  },

  getInternalReader(reader) {
    return reader?._internalReader;
  },

  isVerticalSplit(reader) {
    const ir = this.getInternalReader(reader);
    return ir?.splitType === "vertical" && !!ir._secondaryView;
  },

  getPaneFromPrimaryFlag(isPrimary) {
    return isPrimary ? "primary" : "secondary";
  },

  getClickedPane(reader) {
    const ir = this.getInternalReader(reader);
    if (!ir) return null;
    return this.getPaneFromPrimaryFlag(ir._lastViewPrimary);
  },

  getView(reader, pane) {
    const ir = this.getInternalReader(reader);
    if (!ir) return null;
    return pane === "primary" ? ir._primaryView : ir._secondaryView;
  },

  getOtherPane(pane) {
    return pane === "primary" ? "secondary" : "primary";
  },

  getTabState(tabID) {
    if (!this.tabStates.has(tabID)) {
      this.tabStates.set(tabID, { mainPane: null });
    }
    return this.tabStates.get(tabID);
  },

  isInternalLinkNavigation(location) {
    if (!location || typeof location !== "object") return false;
    if (location.annotationID) return false;
    return !!(
      location.position ||
      location.dest ||
      location.pageIndex !== undefined ||
      location.pageNumber !== undefined ||
      location.pageLabel
    );
  },

  ensureHooks(reader) {
    if (!reader?.tabID) return;
    const ir = this.getInternalReader(reader);
    if (!ir) return;

    for (const pane of ["primary", "secondary"]) {
      const view = this.getView(reader, pane);
      if (!view || typeof view.navigate !== "function") continue;
      if (this.hookedViews.has(view)) continue;

      const originalNavigate = view.navigate.bind(view);
      const tabID = reader.tabID;
      const self = this;

      view.navigate = async function (location, options = {}) {
        const state = self.getTabState(tabID);
        if (
          state.mainPane === pane &&
          self.isVerticalSplit(reader) &&
          self.isInternalLinkNavigation(location)
        ) {
          const targetView = self.getView(
            reader,
            self.getOtherPane(pane),
          );
          if (targetView?.navigate) {
            const targetHook = self.hookedViews.get(targetView);
            const navigateFn =
              targetHook?.originalNavigate ||
              targetView.navigate.bind(targetView);
            await navigateFn(location, options);
            return;
          }
        }
        return originalNavigate(location, options);
      };

      this.hookedViews.set(view, { originalNavigate, pane, tabID });
    }
  },

  removeHooks(reader) {
    for (const pane of ["primary", "secondary"]) {
      const view = this.getView(reader, pane);
      if (!view) continue;
      const hook = this.hookedViews.get(view);
      if (hook) {
        view.navigate = hook.originalNavigate;
        this.hookedViews.delete(view);
      }
    }
    if (reader?.tabID) {
      this.tabStates.delete(reader.tabID);
    }
  },

  _onCreateViewContextMenu(event) {
    const { reader, append } = event;
    if (!reader?.tabID) return;

    this.ensureHooks(reader);

    if (!this.isVerticalSplit(reader)) return;

    const clickedPane = this.getClickedPane(reader);
    if (!clickedPane) return;

    const tabID = reader.tabID;
    const state = this.getTabState(tabID);
    const isMain = state.mainPane === clickedPane;

    append({
      label: this.getString("menu-separator-label"),
      disabled: true,
      persistent: true,
    });

    append({
      label: isMain
        ? this.getString("clear-main-pane")
        : this.getString("set-main-pane"),
      checked: isMain,
      onCommand: () => {
        const current = this.getTabState(tabID);
        if (current.mainPane === clickedPane) {
          current.mainPane = null;
        } else {
          current.mainPane = clickedPane;
        }
      },
    });
  },
};

Zotero.SplitLinkNavigator = SplitLinkNavigator;
