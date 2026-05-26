import BurdurWebTasarimPage from '@/components/BurdurWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Burdur Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Burdur web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Burdur'daki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "burdur web tasarım, burdur mobil uygulama, burdur kurumsal web tasarım, burdur mobil uygulama ajansı, burdur e-ticaret sitesi, burdur seo uzmanı, burdur yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/burdur-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Burdur Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/burdur-web-tasarim",
    },
  };
}

export default async function BurdurWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Burdur page data fetch error:", error);
  }

  return (
    <main>
      <BurdurWebTasarimPage initialProjects={projects} />
    </main>
  );
}
