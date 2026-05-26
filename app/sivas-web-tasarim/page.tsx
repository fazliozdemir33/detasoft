import SivasWebTasarimPage from '@/components/SivasWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Sivas Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Sivas web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Sivas'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "sivas web tasarım, sivas mobil uygulama, sivas kurumsal web tasarım, sivas mobil uygulama ajansı, sivas e-ticaret sitesi, sivas seo uzmanı, sivas yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/sivas-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Sivas Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/sivas-web-tasarim",
    },
  };
}

export default async function SivasWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Sivas page data fetch error:", error);
  }

  return (
    <main>
      <SivasWebTasarimPage initialProjects={projects} />
    </main>
  );
}
