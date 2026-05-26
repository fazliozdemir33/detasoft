import AfyonkarahisarWebTasarimPage from '@/components/AfyonkarahisarWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Afyonkarahisar Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Afyonkarahisar web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Afyonkarahisar'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "afyonkarahisar web tasarım, afyonkarahisar mobil uygulama, afyonkarahisar kurumsal web tasarım, afyonkarahisar mobil uygulama ajansı, afyonkarahisar e-ticaret sitesi, afyonkarahisar seo uzmanı, afyonkarahisar yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/afyonkarahisar-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Afyonkarahisar Web Tasarım ve Mobil Uygulama Ajansı",
        },
      ],
      locale: "tr_TR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/nobgblack.png"],
    },
    alternates: {
      canonical: "https://detasoft.com.tr/afyonkarahisar-web-tasarim",
    },
  };
}

export default async function AfyonkarahisarWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Afyonkarahisar page data fetch error:", error);
  }

  return (
    <main>
      <AfyonkarahisarWebTasarimPage initialProjects={projects} />
    </main>
  );
}
