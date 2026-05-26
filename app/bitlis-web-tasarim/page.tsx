import BitlisWebTasarimPage from '@/components/BitlisWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Bitlis Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Bitlis web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Bitlis'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "bitlis web tasarım, bitlis mobil uygulama, bitlis kurumsal web tasarım, bitlis mobil uygulama ajansı, bitlis e-ticaret sitesi, bitlis seo uzmanı, bitlis yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/bitlis-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Bitlis Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/bitlis-web-tasarim",
    },
  };
}

export default async function BitlisWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Bitlis page data fetch error:", error);
  }

  return (
    <main>
      <BitlisWebTasarimPage initialProjects={projects} />
    </main>
  );
}
