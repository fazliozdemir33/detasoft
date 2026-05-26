import SanliurfaWebTasarimPage from '@/components/SanliurfaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Şanlıurfa Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Şanlıurfa web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Şanlıurfa'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "sanliurfa web tasarım, sanliurfa mobil uygulama, sanliurfa kurumsal web tasarım, sanliurfa mobil uygulama ajansı, sanliurfa e-ticaret sitesi, sanliurfa seo uzmanı, sanliurfa yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/sanliurfa-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Şanlıurfa Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/sanliurfa-web-tasarim",
    },
  };
}

export default async function SanliurfaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Şanlıurfa page data fetch error:", error);
  }

  return (
    <main>
      <SanliurfaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
