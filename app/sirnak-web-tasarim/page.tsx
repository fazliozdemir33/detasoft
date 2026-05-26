import SirnakWebTasarimPage from '@/components/SirnakWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Şırnak Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Şırnak web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Şırnak'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "sirnak web tasarım, sirnak mobil uygulama, sirnak kurumsal web tasarım, sirnak mobil uygulama ajansı, sirnak e-ticaret sitesi, sirnak seo uzmanı, sirnak yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/sirnak-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Şırnak Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/sirnak-web-tasarim",
    },
  };
}

export default async function SirnakWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Şırnak page data fetch error:", error);
  }

  return (
    <main>
      <SirnakWebTasarimPage initialProjects={projects} />
    </main>
  );
}
