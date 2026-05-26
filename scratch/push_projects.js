const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const defaultProjects = [
  { name: "Nebula Finance", type: "Fintech", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0", year: "24", description: "Finans dünyasında yeni nesil dijital deneyim. Karmaşık veri yapılarını zarif ve işlevsel bir arayüze dönüştürdük." },
  { name: "Global Tech Inc", type: "Enterprise", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", year: "23", description: "Kurumsal iş akışlarını optimize eden küresel ölçekli bir altyapı çözümü." },
  { name: "Lumina Health", type: "Medical", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef", year: "24", description: "Sağlık sektöründe dijitalleşmenin zirvesi. Hasta takip ve teşhis süreçlerini yapay zeka ile buluşturan platform." },
  { name: "Zenith Retail", type: "E-Commerce", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8", year: "24", description: "Modern ticaretin yeni yüzü. Kullanıcı odaklı alışveriş deneyimi ve yüksek performanslı satış kanalı." },
  { name: "Aura Creative", type: "Branding", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe", year: "23", description: "Yaratıcı vizyonun dijital kimlikle buluşması. Marka hikayesini etkileşimli bir sanat galerisine dönüştürdük." },
  { name: "Velocity Log", type: "Logistics", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d", year: "24", description: "Lojistik operasyonlarında gerçek zamanlı verimlilik. Tedarik zincirini akıllı ve şeffaf hale getiren takip sistemi." },
  { name: "Nova Media", type: "Streaming", image: "https://images.unsplash.com/photo-1593784991095-a205069470b6", year: "24", description: "Eğlencenin yeni frekansı. Yüksek çözünürlüklü içerik dağıtımı ve kişiselleştirilmiş yayıncılık altyapısı." }
];

async function main() {
  console.log("Pushing projects to database...");
  for (let i = 0; i < defaultProjects.length; i++) {
    const p = defaultProjects[i];
    await prisma.project.upsert({
      where: { id: `project-${i}` }, // Using fixed IDs for repeatable script
      update: {
        name: p.name,
        type: p.type,
        image: p.image,
        year: p.year,
        description: p.description,
        order: i + 1
      },
      create: {
        id: `project-${i}`,
        name: p.name,
        type: p.type,
        image: p.image,
        year: p.year,
        description: p.description,
        order: i + 1
      }
    });
  }
  console.log("Done!");
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
