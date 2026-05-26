import BilecikWebTasarimPage from '@/components/BilecikWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Bilecik Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Bilecik web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Bilecik'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "bilecik web tasarım, bilecik mobil uygulama, bilecik kurumsal web tasarım, bilecik mobil uygulama ajansı, bilecik e-ticaret sitesi, bilecik seo uzmanı, bilecik yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/bilecik-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Bilecik Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/bilecik-web-tasarim",
    },
  };
}

export default async function BilecikWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Bilecik page data fetch error:", error);
  }

  return (
    <main>
      <BilecikWebTasarimPage initialProjects={projects} />
    </main>
  );
}
