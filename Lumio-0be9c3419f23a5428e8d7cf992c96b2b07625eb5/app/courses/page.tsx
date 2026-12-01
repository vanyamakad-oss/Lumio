
"use client";

import Link from "next/link";
import { useState } from "react";

const courses = [
  {
    title: "Основы программирования",
    category: "Программирование",
    level: "Для начинающих",
    lessons: 24,
    icon: "💻",
    color: "from-blue-500/20 to-cyan-500/10",
    id: "programming",
  },
  {
    title: "Математика: от основ до продвинутого",
    category: "Математика",
    level: "Все уровни",
    lessons: 32,
    icon: "📐",
    color: "from-purple-500/20 to-pink-500/10",
    id: "algebra",
  },
  {
    title: "Английский язык",
    category: "Языки",
    level: "Для начинающих",
    lessons: 28,
    icon: "🌍",
    color: "from-pink-500/20 to-orange-500/10",
    id: "english",
  },
  {
    title: "Подготовка к экзаменам",
    category: "Школа",
    level: "Школьная программа",
    lessons: 40,
    icon: "🎓",
    color: "from-orange-500/20 to-yellow-500/10",
    id: "algebra",
  },
  {
    title: "Веб-дизайн",
    category: "Дизайн",
    level: "Для начинающих",
    lessons: 18,
    icon: "🎨",
    color: "from-fuchsia-500/20 to-purple-500/10",
    id: "design",
  },
  {
    title: "JavaScript с нуля",
    category: "Программирование",
    level: "Для начинающих",
    lessons: 36,
    icon: "⚡",
    color: "from-cyan-500/20 to-blue-500/10",
    id: "programming",
  },
];

const categories = [
  "Все",
  "Программирование",
  "Математика",
  "Языки",
  "Школа",
  "Дизайн",
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      activeCategory === "Все" ||
      course.category === activeCategory;

    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#070914] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070914]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3 text-2xl font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              📖
            </span>
            Lumio<span className="text-blue-400">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <a href="#courses" className="transition hover:text-white">Обучение</a>
            <a href="#ai" className="transition hover:text-white">Lumio AI</a>
            <a href="#features" className="transition hover:text-white">Возможности</a>
          </nav>

          <a
            href="#courses"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold transition hover:scale-105"
          >
            Начать учиться
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-8 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm text-blue-300">
            ✨ Новая эра образования
          </div>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Учись без
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              ограничений
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            Lumio — образовательная экосистема, которая объединяет
            знания, технологии и искусственный интеллект.
            Твоё развитие начинается здесь.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#courses"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 font-semibold shadow-lg shadow-blue-900/30 transition hover:scale-105"
            >
              Начать обучение →
            </a>
            <a
              href="#ai"
              className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-semibold transition hover:bg-white/10"
            >
              Открыть Lumio AI
            </a>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
            <div>
              <div className="text-3xl font-bold">∞</div>
              <div className="mt-2 text-sm text-gray-500">Возможностей</div>
            </div>
            <div>
              <div className="text-3xl font-bold">AI</div>
              <div className="mt-2 text-sm text-gray-500">Умное обучение</div>
            </div>
            <div>
              <div className="text-3xl font-bold">24/7</div>
              <div className="mt-2 text-sm text-gray-500">Доступ к знаниям</div>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            ТВОЁ ОБРАЗОВАНИЕ
          </p>
          <h2 className="text-4xl font-bold">Каталог курсов</h2>
          <p className="mt-3 text-gray-400">
            Выбирай направление и развивай свои навыки.
          </p>
        </div>

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="🔍  Найти курс..."
          className="mb-6 w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500"
        />

        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-5 py-3 text-sm transition ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  : "border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course, index) => (
            <article
              key={`${course.title}-${index}`}
              className={`rounded-3xl border border-white/10 bg-gradient-to-br ${course.color} p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40`}
            >
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
                {course.icon}
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
                {course.category}
              </p>

              <h3 className="min-h-14 text-xl font-bold">
                {course.title}
              </h3>

              <div className="mt-5 flex items-center justify-between text-sm text-gray-400">
                <span>{course.level}</span>
                <span>{course.lessons} уроков</span>
              </div>

              <Link
                href={`/courses/${course.id}`}
                className="mt-7 block w-full rounded-xl border border-white/15 bg-white/5 py-3 text-center font-semibold transition hover:bg-white/10"
              >
                Открыть курс →
              </Link>
            </article>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="py-16 text-center text-gray-400">
            Курсы не найдены. Попробуй изменить запрос.
          </p>
        )}
      </section>

      <section id="ai" className="mx-auto max-w-7xl px-6 py-20">
        <div className="overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-10 md:p-16">
          <div className="max-w-2xl">
            <div className="mb-5 text-4xl">🤖</div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-purple-300">
              ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ
            </p>
            <h2 className="text-4xl font-bold md:text-5xl">
              Твой личный помощник в обучении
            </h2>
            <p className="mt-6 leading-8 text-gray-300">
              Объяснение сложных тем, помощь с задачами,
              создание тестов и персональные планы обучения.
              Всё в одном месте.
            </p>
            <Link
              href="/ai"
              className="mt-8 inline-block rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-semibold transition hover:scale-105"
            >
              Исследовать Lumio AI →
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">
          Всё для твоего развития
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["📈", "Прогресс", "Следи за своими достижениями и результатами."],
            ["🏆", "Достижения", "Получай награды за новые знания."],
            ["🧠", "Практика", "Закрепляй знания с помощью заданий и тестов."],
          ].map(([icon, title, description]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-7"
            >
              <div className="mb-5 text-3xl">{icon}</div>
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className="text-sm leading-6 text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 border-t border-white/10 px-6 py-10 text-center text-sm text-gray-500">
        <div className="mb-3 text-xl font-bold text-white">
          Lumio<span className="text-blue-400">.</span>
        </div>
        Learn without limits.
        <p className="mt-3">© 2026 Lumio. Все права защищены.</p>
      </footer>
    </main>
  );
}
