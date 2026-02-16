import { setupL10N, t } from "./libs/l10n";
import zhCN from "./translations/zhCN";
import { LanternOverlay } from "./ui/LanternOverlay";

export let pluginName: string;
let headbarButtonId: string;
let cssRole: string;

export async function load(_name: string) {
  pluginName = _name;
  headbarButtonId = `${pluginName}.headbar.lanterns`;
  cssRole = `${pluginName}.style.lanterns`;

  setupL10N(orca.state.locale, { "zh-CN": zhCN });

  await orca.plugins.setSettingsSchema(pluginName, {
    lanternChars: {
      label: t("Lantern characters"),
      description: t(
        "Four characters to be displayed on the lanterns in sequence",
      ),
      type: "string",
      defaultValue: "春节快乐",
    },
  });

  orca.themes.injectCSSResource(`${pluginName}/dist/lanterns.css`, cssRole);
  orca.headbar.registerHeadbarButton(headbarButtonId, () => <LanternOverlay />);

  console.log(`${pluginName} loaded.`);
}

export async function unload() {
  if (headbarButtonId) {
    orca.headbar.unregisterHeadbarButton(headbarButtonId);
  }

  if (cssRole) {
    orca.themes.removeCSSResources(cssRole);
  }

  console.log(`${pluginName} unloaded.`);
}
