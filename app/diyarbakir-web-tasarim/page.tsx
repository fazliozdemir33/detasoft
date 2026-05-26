import DiyarbakirWebTasarimPage from '@/components/DiyarbakirWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Diyarbakır Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Diyarbakır web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Diyarbakır'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "diyarbakir web tasarım, diyarbakir mobil uygulama, diyarbakir kurumsal web tasarım, diyarbakir mobil uygulama ajansı, diyarbakir e-ticaret sitesi, diyarbakir seo uzmanı, diyarbakir yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/diyarbakir-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Diyarbakır Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/diyarbakir-web-tasarim",
    },
  };
}

export default async function DiyarbakirWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Diyarbakır page data fetch error:", error);
  }

  return (
    <main>
      <DiyarbakirWebTasarimPage initialProjects={projects} />
    </main>
  );
}
