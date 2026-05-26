import EskisehirWebTasarimPage from '@/components/EskisehirWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Eskişehir Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Eskişehir web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Eskişehir'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "eskisehir web tasarım, eskisehir mobil uygulama, eskisehir kurumsal web tasarım, eskisehir mobil uygulama ajansı, eskisehir e-ticaret sitesi, eskisehir seo uzmanı, eskisehir yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/eskisehir-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Eskişehir Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/eskisehir-web-tasarim",
    },
  };
}

export default async function EskisehirWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Eskişehir page data fetch error:", error);
  }

  return (
    <main>
      <EskisehirWebTasarimPage initialProjects={projects} />
    </main>
  );
}
