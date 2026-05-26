import BartinWebTasarimPage from '@/components/BartinWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Bartın Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Bartın web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Bartın'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "bartin web tasarım, bartin mobil uygulama, bartin kurumsal web tasarım, bartin mobil uygulama ajansı, bartin e-ticaret sitesi, bartin seo uzmanı, bartin yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/bartin-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Bartın Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/bartin-web-tasarim",
    },
  };
}

export default async function BartinWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Bartın page data fetch error:", error);
  }

  return (
    <main>
      <BartinWebTasarimPage initialProjects={projects} />
    </main>
  );
}
