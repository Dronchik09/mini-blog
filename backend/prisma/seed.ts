import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPasswordHash = await bcrypt.hash('Admin123!', 10);
  const userPasswordHash = await bcrypt.hash('User123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@miniblog.dev' },
    update: {},
    create: {
      name: 'Олена Коваль',
      email: 'admin@miniblog.dev',
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'user@miniblog.dev' },
    update: {},
    create: {
      name: 'Тарас Шевчук',
      email: 'user@miniblog.dev',
      passwordHash: userPasswordHash,
      role: Role.USER,
    },
  });

  const samplePosts = [
    {
      title: 'Архітектура міні-блогу на Next.js App Router та Express',
      excerpt:
        'Як поєднати серверний рендеринг у Next.js із чистим шаруватим REST API на Express без зайвої складності та блимання інтерфейсу.',
      content: `Сучасний веб-застосунок часто виграє від чіткого розділення відповідальності між фронтендом і бекендом. У цьому проєкті ми використовуємо Next.js App Router для рендерингу сторінок і швидкої навігації, а Express — як легкий та передбачуваний API-сервер.

Ключовий принцип — не тягнути все у клієнтські компоненти. Сторінки залишаються Server Components, отримують початкові дані на сервері, а інтерактивні елементи (пошук із debounce, форми входу та адмін-панель) виносяться в ізольовані клієнтські модулі.

Для сесії ми обрали httpOnly cookies замість localStorage. Це захищає токен від XSS і дає змогу Next.js middleware миттєво визначати авторизацію ще до рендеру сторінки — жодного блимання кнопок під час перезавантаження.`,
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Чому типографія визначає 80% враження від блогу',
      excerpt:
        'Читабельність тексту, ритм відступів і контраст — базові речі, які перетворюють набір карток на справжнє редакційне видання.',
      content: `Коли користувач відкриває статтю, перше, що він оцінює підсвідомо — не колір кнопок і не анімації, а зручність читання. Оптимальна довжина рядка (60–75 символів), достатній міжрядковий інтервал і чітка ієрархія заголовків створюють відчуття спокою та довіри.

У нашому міні-блозі ми відмовилися від шаблонних кислотних градієнтів на користь теплої палітри, схожої на якісний друкований журнал: паперовий фон, глибокий чорнильний текст, виразні межі та один акцентний колір.`,
      imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Валідація запитів через Yup у Express middleware',
      excerpt:
        'Єдиний підхід до перевірки вхідних даних на бекенді робить контролери тонкими, а сервіси — сфокусованими лише на бізнес-логіці.',
      content: `Дублювання перевірок на кшталт if (!title) у кожному сервісі швидко перетворює код на хаос. Значно чистіше рішення — описувати схеми валідації через Yup і підключати їх на рівні маршрутів через універсальний validateBody(schema).

Коли запит доходить до контролера, дані вже гарантовано відповідають очікуваній структурі, зайві пробіли обрізані, а помилки формату повертаються клієнту в єдиному передбачуваному форматі JSON.`,
      imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Оптимістичні оновлення та кешування з TanStack Query',
      excerpt:
        'Як налаштувати серверний префетч даних і миттєву інвалідацію кешу після створення чи видалення постів в адмінці.',
      content: `TanStack Query бере на себе синхронізацію серверного стану: кешування, повторні запити при фокусі та інвалідацію після мутацій. У поєднанні з HydrationBoundary дані першого завантаження приходять уже з HTML, а подальші переходи, пошук і пагінація працюють миттєво без повного перезавантаження сторінки.`,
      imageUrl: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const existingCount = await prisma.post.count();
  if (existingCount === 0) {
    await prisma.post.createMany({
      data: samplePosts.map((post) => ({
        ...post,
        authorId: admin.id,
      })),
    });
  }

  console.log('[Seed] Database seeded with default users and posts');
}

main()
  .catch((error) => {
    console.error('[Seed] Failed to seed database:', error);
    throw error;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
