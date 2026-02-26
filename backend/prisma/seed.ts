import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create categories
  const budsCategory = await prisma.category.upsert({
    where: { slug: 'buds' },
    update: {},
    create: {
      name: 'Earbuds',
      slug: 'buds',
    },
  });

  const speakersCategory = await prisma.category.upsert({
    where: { slug: 'speakers' },
    update: {},
    create: {
      name: 'Speakers',
      slug: 'speakers',
    },
  });

  const neckbandsCategory = await prisma.category.upsert({
    where: { slug: 'neckbands' },
    update: {},
    create: {
      name: 'Neckbands',
      slug: 'neckbands',
    },
  });

  const earphonesCategory = await prisma.category.upsert({
    where: { slug: 'earphones' },
    update: {},
    create: {
      name: 'Earphones',
      slug: 'earphones',
    },
  });

  console.log('Categories created');

  // Create brands
  const portronicsBrand = await prisma.brand.upsert({
    where: { slug: 'portronics' },
    update: {},
    create: {
      name: 'Portronics',
      slug: 'portronics',
    },
  });

  console.log('Brands created');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@findsound.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@findsound.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('Admin user created');

  // Create Portronics Conch Theta L product
  const product = await prisma.product.upsert({
    where: { slug: 'portronics-conch-theta-l' },
    update: {},
    create: {
      name: 'Portronics Conch Theta L',
      slug: 'portronics-conch-theta-l',
      description: 'Premium wired earphones with high-quality sound and built-in microphone',
      brandId: portronicsBrand.id,
      categoryId: earphonesCategory.id,
      price: 499,
      rating: 4.2,
      reviewCount: 156,
      launchDate: new Date('2025-07-21'),
      image: '/images/products/portronics-conch-theta-l.jpg',
      specs: {
        create: {
          batteryLife: null,
          bluetoothVersion: null,
          anc: false,
          waterResistance: null,
          driverSize: '14.2 mm',
          weight: null,
          connectivity: 'Wired',
          chargingTime: null,
          color: 'White',
        },
      },
      prices: {
        create: [
          {
            platform: 'Amazon',
            price: 499,
            affiliateLink: 'https://amazon.in',
          },
          {
            platform: 'Flipkart',
            price: 499,
            affiliateLink: 'https://flipkart.com',
          },
        ],
      },
    },
  });

  console.log('Product created:', product.name);
  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
