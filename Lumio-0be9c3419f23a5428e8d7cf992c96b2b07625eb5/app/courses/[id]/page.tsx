
import Link from "next/link";
import { connection } from "next/server";

const courses: Record<
  string,
  {
    title: string;
    category: string;
    description: string;
    level: string;
    lessons: string[];
  }
> = {
  programming: {
    title: "Основы программирования",
    category: "Программирование",
    description:
      "Познакомься с программированием, изучи основы логики и напиши свои первые программы.",
    level: "Начальный уровень",
    lessons: [
      "Что такое программирование?",
      "Как работают программы",
      "Переменные и типы данных",
      "Условия и логика",
      "Циклы и повторения",
      "Создание первой программы",
    ],
  },
  "web-development": {
    title: "Веб-разработка с нуля",
    category: "Программирование",
    description:
      "Научись создавать сайты с помощью HTML, CSS и JavaScript.",
    level: "Начальный уровень",
    lessons: [
      "Как устроены сайты",
      "Знакомство с HTML",
      "Основы CSS",
      "Создание красивых страниц",
      "Знакомство с JavaScript",
      "Первый сайт",
    ],
  },
  algebra: {
    title: "Математика: алгебра",
    category: "Школа",
    description:
      "Разбери уравнения, функции и основные темы школьной алгебры.",
    level: "Средний уровень",
    lessons: [
      "Числа и выражения",
      "Линейные уравнения",
      "Степени и корни",
      "Функции",
      "Квадратные уравнения",
      "Практика и повторение",
    ],
  },
  english: {
    title: "Английский язык",
    category: "Языки",
    description:
      "Развивай словарный запас, грамматику и навыки общения на английском.",
    level: "Начальный уровень",
    lessons: [
      "Знакомство и приветствия",
      "Основные слова",
      "Глагол to be",
      "Настоящее время",
      "Построение предложений",
      "Практика общения",
    ],
  },
  physics: {
    title: "Физика: основы",
    category: "Школа",
    description:
      "Изучи основные законы физики на понятных примерах.",
    level: "Начальный уровень",
    lessons: [
      "Что изучает физика?",
      "Физические величины",
      "Движение и скорость",
      "Сила и масса",
      "Энергия",
      "Практические задачи",
    ],
  },
  design: {
    title: "Основы дизайна",
    category: "Творчество",
    description:
      "Освой композицию, цвет и принципы создания красивого дизайна.",
    level: "Начальный уровень",
    lessons: [
      "Что такое дизайн?",
      "Основы композиции",
      "Работа с цветом",
      "Типографика",
      "Создание макета",
      "Первый дизайн-проект",
    ],
  },
};

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();

  const { id } = await params;

  const course = courses[id] ?? {
    title: "Образовательный курс",
    category: "Обучение",
    description:
      "Изучай новые темы, выполняй задания и развивай свои навыки вместе с Lumio.",
    level: "Для самостоятельного обучения",
    lessons: [
      "Введение в тему",
      "Основные понятия",
      "Изучение материала",
      "Практические задания",
      "Проверка знаний",
      "Итоговое повторение",
    ],
  };

  return (
    <main className="min-h-screen bg-[#080b18] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            📖 Lumio<span className="text-blue-400">.</span>
          </Link>

          <Link
            href="/courses"
            className="text-sm text-gray-400 transition hover:text-white"
          >
            Все курсы →
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-14">
        <section className="mb-14">
          <span className="inline-block rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            {course.category}
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            {course.title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
            {course.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-6 text-sm text-gray-400">
            <span>📚 {course.lessons.length} уроков</span>
            <span>◷ Для самостоятельного обучения</span>
            <span>🎓 {course.level}</span>
          </div>

          <a
            href="#lessons"
            className="mt-10 inline-flex rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-semibold shadow-lg shadow-blue-900/20 transition hover:scale-105"
          >
            Начать обучение →
          </a>
        </section>

        <section id="lessons">
          <h2 className="text-2xl font-bold">Программа курса</h2>

          <p className="mt-3 text-gray-400">
            Последовательно изучай темы и двигайся к своей цели.
          </p>

          <div className="mt-8 space-y-3">
            {course.lessons.map((lesson, index) => (
              <Link
                key={lesson}
                href={`/courses/${id}/lesson/${index + 1}`}
                className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-500/50 hover:bg-white/[0.06]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 font-bold text-blue-400">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{lesson}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Урок {index + 1}
                  </p>
                </div>

                <span className="text-xl text-blue-400">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950/50 to-purple-950/50 p-8 text-center">
          <h2 className="text-2xl font-bold">
            Готов получать новые знания?
          </h2>

          <p className="mt-3 text-gray-400">
            Твой путь к новым возможностям начинается здесь.
          </p>

          <Link
            href="/courses"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-500"
          >
            Посмотреть другие курсы
          </Link>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-7 text-center text-sm text-gray-500">
          <p className="font-bold text-white">Lumio.</p>
          <p className="mt-2">Learn without limits.</p>
          <p className="mt-2">© 2026 Lumio. Все права защищены.</p>
        </footer>
      </div>
    </main>
  );
}
