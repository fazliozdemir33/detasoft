const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const settings = await prisma.settings.findUnique({
      where: { id: 'site-settings' }
    });
    console.log('Settings:', settings);
  } catch (e) {
    console.error('Error accessing settings:', e);
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
