import ServiceCitiesPage from '@/components/ServiceCitiesPage';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const title = "Hizmet İllerimiz | DetaSoft Yazılım Ajansı";
  const description = "Türkiye'nin dört bir yanındaki işletmeler için yerele özel SEO stratejileri, kurumsal web tasarım ve dijital dönüşüm hizmetleri sunduğumuz hizmet bölgelerimiz.";
  
  return {
    title: title,
    description: description,
    keywords: "hizmet illerimiz, web tasarım hizmet bölgeleri, seo uyumlu web tasarım, kurumsal web sitesi",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/hizmet-illerimiz",
      siteName: "DetaSoft",
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Hizmet İllerimiz",
        },
      ],
      locale: "tr_TR",
      type: "website",
    },
    alternates: {
      canonical: "https://detasoft.com.tr/hizmet-illerimiz",
    },
  };
}

export default function HizmetIllerimiz() {
  return <ServiceCitiesPage />;
}
