import ElazigWebTasarimPage from '@/components/ElazigWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Elazığ Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Elazığ web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Elazığ'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "elazig web tasarım, elazig mobil uygulama, elazig kurumsal web tasarım, elazig mobil uygulama ajansı, elazig e-ticaret sitesi, elazig seo uzmanı, elazig yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/elazig-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Elazığ Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/elazig-web-tasarim",
    },
  };
}

export default async function ElazigWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Elazığ page data fetch error:", error);
  }

  return (
    <main>
      <ElazigWebTasarimPage initialProjects={projects} />
    </main>
  );
}
