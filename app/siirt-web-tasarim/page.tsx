import SiirtWebTasarimPage from '@/components/SiirtWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Siirt Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Siirt web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Siirt'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "siirt web tasarım, siirt mobil uygulama, siirt kurumsal web tasarım, siirt mobil uygulama ajansı, siirt e-ticaret sitesi, siirt seo uzmanı, siirt yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/siirt-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Siirt Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/siirt-web-tasarim",
    },
  };
}

export default async function SiirtWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Siirt page data fetch error:", error);
  }

  return (
    <main>
      <SiirtWebTasarimPage initialProjects={projects} />
    </main>
  );
}
