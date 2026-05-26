import ProjectsPage from '@/components/ProjectsPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await (prisma as any).settings?.findUnique({
    where: { id: 'site-settings' }
  }).catch(() => null);

  const siteTitle = settings?.siteTitle || "DetaSoft";

  return {
    title: `Projeler | ${siteTitle} Dijital Sanat Galerisi`,
    description: `${siteTitle} tarafından hayata geçirilen seçkin dijital projelerimizi keşfedin. Geleceği tasarlıyoruz.`,
    alternates: {
      canonical: '/projects',
    },
    openGraph: {
      title: `Projeler | ${siteTitle} Dijital Proje Portföyü`,
      description: "Hayata geçirdiğimiz seçkin dijital projelerimizi keşfedin.",
      images: ["/nobgblack.png"],
    }
  };
}

export default async function Page() {
  let projects: any[] = [];
  try {
    projects = await prisma.project.findMany({
      orderBy: { order: 'asc' }
    });
  } catch (e) {
    console.error("Project fetch error:", e);
  }

  return <ProjectsPage initialProjects={projects} />;
}
