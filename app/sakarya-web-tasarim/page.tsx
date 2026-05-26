import SakaryaWebTasarimPage from '@/components/SakaryaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Sakarya Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Sakarya web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Sakarya'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "sakarya web tasarım, sakarya mobil uygulama, sakarya kurumsal web tasarım, sakarya mobil uygulama ajansı, sakarya e-ticaret sitesi, sakarya seo uzmanı, sakarya yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/sakarya-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Sakarya Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/sakarya-web-tasarim",
    },
  };
}

export default async function SakaryaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Sakarya page data fetch error:", error);
  }

  return (
    <main>
      <SakaryaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
