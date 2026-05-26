import LandingPage from '@/components/LandingPage'; // Updated
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 0;

const FORCE_REBUILD = "2026-05-09 10:52";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await (prisma as any).settings?.findUnique({
    where: { id: 'site-settings' }
  }).catch(() => null);

  const siteTitle = settings?.siteTitle || "DetaSoft";
  const siteDescription = settings?.siteDescription || "DetaSoft, Mersin merkezli elit bir yazılım ajansıdır.";

  return {
    title: `${siteTitle} | Mersin Yazılım Ajansı & Web Tasarım Stüdyosu`,
    description: siteDescription,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: `${siteTitle} | Profesyonel Yazılım ve Tasarım Çözümleri`,
      description: "Dijital dönüşümde mükemmel hassasiyet.",
      images: ["/nobgblack.png"],
    }
  };
}

export default async function Home() {
  let projects = [];
  let services = [];
  let settings = null;
  
  try {
    if (prisma && (prisma as any).settings) {
      settings = await (prisma as any).settings.findUnique({
        where: { id: 'site-settings' }
      });
    }

    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
    
    if (prisma && (prisma as any).service) {
      services = await (prisma as any).service.findMany({
        orderBy: { order: 'asc' }
      });
    }
  } catch (error) {
    console.error("Home page data fetch error:", error);
  }

  return (
    <main>
      <LandingPage initialProjects={projects} initialServices={services} settings={settings} />
    </main>
  );
}
