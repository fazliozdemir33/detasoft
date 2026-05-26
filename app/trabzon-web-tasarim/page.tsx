import TrabzonWebTasarimPage from '@/components/TrabzonWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Trabzon Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Trabzon web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Trabzon'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "trabzon web tasarım, trabzon mobil uygulama, trabzon kurumsal web tasarım, trabzon mobil uygulama ajansı, trabzon e-ticaret sitesi, trabzon seo uzmanı, trabzon yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/trabzon-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Trabzon Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/trabzon-web-tasarim",
    },
  };
}

export default async function TrabzonWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Trabzon page data fetch error:", error);
  }

  return (
    <main>
      <TrabzonWebTasarimPage initialProjects={projects} />
    </main>
  );
}
