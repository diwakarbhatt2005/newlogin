import type { ThemeConfig } from "antd";
import { theme as antdTheme } from "antd";
import { palette } from "./palette";

export type Mode = "light" | "dark";

export const getTheme = (mode: Mode): ThemeConfig => ({
  cssVar: true,
  algorithm:
    mode === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: palette.brand.primary,
    colorInfo: palette.brand.info,
    colorSuccess: palette.status.success,
    colorWarning: palette.status.warning,
    colorError: palette.status.error,
    // borderRadius: 8,
    fontSize: 14,
    colorText: mode === "dark" ? palette.dark.text : palette.light.text,
  },
  components: {
    Layout: {
      bodyBg: mode === "dark" ? palette.dark.bodyBg : palette.light.bodyBg,
      headerBg:
        mode === "dark" ? palette.dark.headerBg : palette.light.headerBg,
      siderBg: mode === "dark" ? palette.dark.siderBg : palette.light.siderBg,
    },
    Card: {
      colorBgContainer:
        mode === "dark" ? palette.dark.cardBg : palette.light.cardBg,
      borderRadiusLG: 8,
    },
  },
});
