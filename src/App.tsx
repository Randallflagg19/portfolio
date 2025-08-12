export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center justify-center p-6">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Привет, я Алексей</h1>
        <p className="text-lg text-gray-600">Начинающий фронтенд-разработчик</p>
      </header>

      <section className="mb-8 max-w-xl text-center">
        <h2 className="text-2xl font-semibold mb-4">Обо мне</h2>
        <p>
          Я учусь создавать современные веб-приложения на React, TypeScript и
          Tailwind. Люблю решать задачи, осваивать новые технологии и делать
          красивый, удобный интерфейс.
        </p>
      </section>

      <section className="max-w-xl text-center">
        <h2 className="text-2xl font-semibold mb-4">Проекты</h2>
        <p className="text-gray-500">Скоро здесь появятся мои работы.</p>
      </section>
    </div>
  );
}
