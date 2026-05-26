import OsmaniyeWebTasarimPage from '@/components/OsmaniyeWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Osmaniye Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Osmaniye web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Osmaniye'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "osmaniye web tasarım, osmaniye mobil uygulama, osmaniye kurumsal web tasarım, osmaniye mobil uygulama ajansı, osmaniye e-ticaret sitesi, osmaniye seo uzmanı, osmaniye yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/osmaniye-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Osmaniye Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/osmaniye-web-tasarim",
    },
  };
}

export default async function OsmaniyeWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Osmaniye page data fetch error:", error);
  }

  return (
    <main>
      <OsmaniyeWebTasarimPage initialProjects={projects} />
    </main>
  );
}
