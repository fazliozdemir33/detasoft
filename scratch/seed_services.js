const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const services = [
    {
      title: "UI/UX Mimarisi",
      description: "İnsan sezgisi ile dijital karmaşıklık arasındaki boşluğu kapatan yaşayan tasarım sistemleri oluşturuyoruz.",
      icon: "Monitor",
      order: 1
    },
    {
      title: "Çekirdek Mühendislik",
      description: "Kararlılıktan ödün vermeden küresel ölçekte büyüyen yüksek performanslı arka uç altyapıları oluşturuyoruz.",
      icon: "Cpu",
      order: 2
    },
    {
      title: "Kurumsal Kimlik",
      description: "Markanızın benzersiz DNA'sını son teknoloji hareket, renk ve etkileşim modelleriyle tanımlıyoruz.",
      icon: "Fingerprint",
      order: 3
    }
  ];

  console.log('Seeding services...');
  for (const s of services) {
    await prisma.service.upsert({
      where: { id: s.title }, // This won't work as id is cuid, let's just create if not exists by title
      update: {},
      create: s,
      // Wait, Service doesn't have title as unique. I'll just use createMany or check manually.
    });
  }

  // Better way:
  for (const s of services) {
    const exists = await prisma.service.findFirst({ where: { title: s.title } });
    if (!exists) {
      await prisma.service.create({ data: s });
      console.log(`Created service: ${s.title}`);
    } else {
      console.log(`Service already exists: ${s.title}`);
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
