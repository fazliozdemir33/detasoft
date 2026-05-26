import TekirdagWebTasarimPage from '@/components/TekirdagWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Tekirdağ Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Tekirdağ web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Tekirdağ'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "tekirdag web tasarım, tekirdag mobil uygulama, tekirdag kurumsal web tasarım, tekirdag mobil uygulama ajansı, tekirdag e-ticaret sitesi, tekirdag seo uzmanı, tekirdag yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/tekirdag-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Tekirdağ Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/tekirdag-web-tasarim",
    },
  };
}

export default async function TekirdagWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Tekirdağ page data fetch error:", error);
  }

  return (
    <main>
      <TekirdagWebTasarimPage initialProjects={projects} />
    </main>
  );
}
