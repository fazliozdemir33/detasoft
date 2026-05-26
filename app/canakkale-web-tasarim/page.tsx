import CanakkaleWebTasarimPage from '@/components/CanakkaleWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Çanakkale Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Çanakkale web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Çanakkale'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "canakkale web tasarım, canakkale mobil uygulama, canakkale kurumsal web tasarım, canakkale mobil uygulama ajansı, canakkale e-ticaret sitesi, canakkale seo uzmanı, canakkale yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/canakkale-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Çanakkale Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/canakkale-web-tasarim",
    },
  };
}

export default async function CanakkaleWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Çanakkale page data fetch error:", error);
  }

  return (
    <main>
      <CanakkaleWebTasarimPage initialProjects={projects} />
    </main>
  );
}
