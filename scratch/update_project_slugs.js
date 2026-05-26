const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

function createSlug(text) {
  return text
    .toString()
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/i̇/g, 'i') // Handle special dotless i
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
}

async function main() {
  const projects = await prisma.project.findMany();
  console.log(`Found ${projects.length} projects to update.`);

  for (const project of projects) {
    if (!project.slug) {
      let baseSlug = createSlug(project.name);
      let newSlug = baseSlug;
      let counter = 1;
      
      // Ensure unique slug
      while (true) {
        const existing = await prisma.project.findUnique({ where: { slug: newSlug } });
        if (!existing) break;
        newSlug = `${baseSlug}-${counter}`;
        counter++;
      }

      await prisma.project.update({
        where: { id: project.id },
        data: { slug: newSlug }
      });
      console.log(`Updated project "${project.name}" -> slug: "${newSlug}"`);
    } else {
      console.log(`Project "${project.name}" already has slug "${project.slug}"`);
    }
  }
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
