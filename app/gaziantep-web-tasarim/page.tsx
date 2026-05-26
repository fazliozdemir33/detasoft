import GaziantepWebTasarimPage from '@/components/GaziantepWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Gaziantep Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Gaziantep web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Gaziantep'teki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "gaziantep web tasarım, gaziantep mobil uygulama, gaziantep kurumsal web tasarım, gaziantep mobil uygulama ajansı, gaziantep e-ticaret sitesi, gaziantep seo uzmanı, gaziantep yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/gaziantep-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Gaziantep Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/gaziantep-web-tasarim",
    },
  };
}

export default async function GaziantepWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Gaziantep page data fetch error:", error);
  }

  return (
    <main>
      <GaziantepWebTasarimPage initialProjects={projects} />
    </main>
  );
}
