export const MAX_ALLOWED_WIDTH = "1024px";

export const ICON_STYLE: React.CSSProperties = {
  fontSize: 16,
  verticalAlign: "middle", // keeps it centered with the text
};

export const INPUT_STYLE: React.CSSProperties = {
  height: "48px", // matches .!h-12 tailwind
  borderRadius: "8px", // matches .rounded-md
};

export const BUTTON_STYLE: React.CSSProperties = {
  height: "48px", // matches .!h-12 tailwind
  color: "invert",
};

export const CONFIRM_MODAL_STYLE: React.CSSProperties = {
  padding: "16px 0",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "8px",
};

export const TEXTAREA_STYLE: React.CSSProperties = {
  height: "68px", // matches .!h-12 tailwind
  borderRadius: "8px", // matches .rounded-md
};

export const STATS_CARD_STYLE: React.CSSProperties = {
  width: "244px",
  height: "96px",
  borderRadius: "8px",
};

export const LINK_STYLE: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "4px 0",
};

export const SLIDER_STYLE: React.CSSProperties = {
  overflow: "auto",
  height: "100vh",
  position: "sticky",
  insetInlineStart: 0,
  top: 0,
  bottom: 0,
  scrollbarWidth: "thin",
  scrollbarGutter: "stable",
  background: "#fff",
};
export const HEADER_STYLE: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 1000,
  width: "100%",
  display: "flex",
  alignItems: "center",
};
