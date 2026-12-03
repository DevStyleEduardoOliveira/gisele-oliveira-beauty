import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gisele Oliveira | Maquiagem Profissional",
  description:
    "Conheça o trabalho de Gisele Oliveira. Maquiagem para noivas, debutantes, formaturas e ocasiões especiais. Entre em contato e consulte disponibilidade.",
  applicationName: "Gisele Oliveira Beauty",
  openGraph: {
    title: "Gisele Oliveira | Beauty Artist",
    description:
      "Beleza que revela sua essência. Elegância que permanece.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}