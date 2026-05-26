import KutahyaWebTasarimPage from '@/components/KutahyaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kütahya Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kütahya web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kütahya'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kutahya web tasarım, kutahya mobil uygulama, kutahya kurumsal web tasarım, kutahya mobil uygulama ajansı, kutahya e-ticaret sitesi, kutahya seo uzmanı, kutahya yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kutahya-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kütahya Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kutahya-web-tasarim",
    },
  };
}

export default async function KutahyaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kütahya page data fetch error:", error);
  }

  return (
    <main>
      <KutahyaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
