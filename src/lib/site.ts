export const siteConfig = {
  name: "Gisele Oliveira",
  brand: "GISELE OLIVEIRA",
  subtitle: "Maquiagem Profissional",
  description:
    "Realce sua beleza com maquiagem profissional, elegancia e cuidado em cada detalhe.",
  whatsapp: "5551982247520",
  whatsappDisplay: "(51) 98224-7520",
  theme: {
    champagne: "#D8C2A0",
    champagneLight: "#F1E6D7",
    cream: "#FAF7F2",
    ivory: "#FFFDF9",
    gold: "#B39468",
    dark: "#29231F",
    muted: "#84796F",
  },
} as const;

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
