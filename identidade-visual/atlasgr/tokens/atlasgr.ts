export const birthubBrand = {
  colors: {
    azulNeon: "#00D4FF",
    azulClaro: "#0284C7",
    rosaNeon: "#FF2D9B",
    rosaClaro: "#D91B7C",
    douradoNeon: "#FFC107",
    canvasDark: "#0D0D0D",
    surfaceDark: "#14141A",
    inkDark: "#F8F9FF",
    inkLight: "#0B132B",
  },
  gradients: {
    assinatura: "linear-gradient(135deg, #00D4FF 0%, #FF2D9B 50%, #FFC107 100%)",
    acao: "linear-gradient(135deg, #FF2D9B 0%, #00D4FF 100%)",
  },
  typography: {
    display: '"Sora", Arial, sans-serif',
    interface: '"Inter", Arial, sans-serif',
    mono: '"IBM Plex Mono", monospace',
  },
  logo: {
    minimumDigitalWidth: { symbol: 14, primary: 56, withTagline: 114 },
    applicationIconSizes: [40, 60, 80],
  },
} as const;

export type BirthubBrand = typeof birthubBrand;
