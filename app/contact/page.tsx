import ContactPage from '@/components/ContactPage';
import { Metadata } from 'next';

import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await (prisma as any).settings?.findUnique({
    where: { id: 'site-settings' }
  }).catch(() => null);

  const siteTitle = settings?.siteTitle || "DetaSoft";

  return {
    title: `İletişim | ${siteTitle} ile Geleceğinizi İnşa Edin`,
    description: `Markanızı geliştirmeye hazır mısınız? ${siteTitle} elit dijital stüdyomuzla iletişime geçin.`,
    alternates: {
      canonical: '/contact',
    },
    openGraph: {
      title: `${siteTitle} İletişim | Elit Yazılım Ajansı`,
      description: "Dijital geleceğinizi bugün başlatın.",
      images: ["/nobgblack.png"],
    }
  };
}

export default async function Page() {
  let services = [];
  try {
    services = await (prisma as any).service.findMany({
      orderBy: { order: 'asc' }
    });
  } catch (e) {
    console.error("Contact page services fetch error:", e);
  }

  return <ContactPage initialServices={services} />;
}
