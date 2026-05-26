import YalovaWebTasarimPage from '@/components/YalovaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Yalova Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Yalova web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Yalova'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "yalova web tasarım, yalova mobil uygulama, yalova kurumsal web tasarım, yalova mobil uygulama ajansı, yalova e-ticaret sitesi, yalova seo uzmanı, yalova yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/yalova-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Yalova Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/yalova-web-tasarim",
    },
  };
}

export default async function YalovaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Yalova page data fetch error:", error);
  }

  return (
    <main>
      <YalovaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
