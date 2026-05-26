import KahramanmarasWebTasarimPage from '@/components/KahramanmarasWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kahramanmaraş Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kahramanmaraş web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kahramanmaraş'taki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kahramanmaraş web tasarım, kahramanmaraş mobil uygulama, kahramanmaraş kurumsal web tasarım, kahramanmaraş mobil uygulama ajansı, kahramanmaraş e-ticaret sitesi, kahramanmaraş seo uzmanı, kahramanmaraş yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kahramanmaras-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kahramanmaraş Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kahramanmaras-web-tasarim",
    },
  };
}

export default async function KahramanmarasWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kahramanmaras page data fetch error:", error);
  }

  return (
    <main>
      <KahramanmarasWebTasarimPage initialProjects={projects} />
    </main>
  );
}
