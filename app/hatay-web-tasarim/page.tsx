import HatayWebTasarimPage from '@/components/HatayWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Hatay Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Hatay web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Hatay'daki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "hatay web tasarım, hatay mobil uygulama, hatay kurumsal web tasarım, hatay mobil uygulama ajansı, hatay e-ticaret sitesi, hatay seo uzmanı, hatay yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/hatay-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Hatay Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/hatay-web-tasarim",
    },
  };
}

export default async function HatayWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Hatay page data fetch error:", error);
  }

  return (
    <main>
      <HatayWebTasarimPage initialProjects={projects} />
    </main>
  );
}
