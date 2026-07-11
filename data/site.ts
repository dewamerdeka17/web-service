export const siteConfig = {
  name: "Dewa Web Service",
  tagline: "Website yang bekerja keras untuk bisnis kamu.",
  description:
    "Jasa pembuatan website untuk membantu UMKM, bisnis lokal, dan personal brand tampil kredibel, mudah dipahami, dan mudah dihubungi.",
  url: process.env.SITE_URL || "https://dewawebservice.vercel.app",
  whatsappNumber: "6285606194973",
  whatsappDisplay: "+62 856-0619-4973",
  whatsappMessage: "Halo saya tertarik membuat website",
  email: "dewamerdeka001@gmail.com",
  location: "Indonesia, melayani online",
  socials: {
    instagram: "https://instagram.com/dewanjeng"
  }
};

export function buildWhatsAppUrl(message = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
