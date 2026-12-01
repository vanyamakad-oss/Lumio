
import Link from "next/link";
import { connection } from "next/server";

const lessonTitles = [
  "Что такое программирование?",
  "Как работают программы",
  "Переменные и типы данных",
  "Условия и логика",
  "Циклы и повторения",
  "Создание первой программы",
];

const lessonContent = [
  {
    text: "Программирование — это процесс создания инструкций, которые компьютер выполняет для решения задач.",
    example: "Например, калькулятор получает числа, выполняет вычисления и показывает результат.",
    task: "Как называется процесс создания инструкций для компьютера?",
    answer: "Программирование",
  },
  {
    text: "Программа состоит из команд. Компьютер выполняет их в определённом порядке.",
    example: "Команда может попросить компьютер вывести текст, посчитать число или сохранить информацию.",
    task: "Что выполняет команды программы?",
    answer: "Компьютер",
  },
  {
    text: "Переменная — это именованное место для хранения данных. В ней можно хранить числа, текст и другие значения.",
    example: "В JavaScript: let age = 15;",
    task: "Как называется место для хранения данных в программе?",
    answer: "Переменная",
  },
  {
    text: "Условия позволяют программе выбирать, какие действия выполнять в зависимости от ситуации.",
    example: "Если пользователь ввёл правильный пароль, программа разрешает вход.",
    task: "Для чего нужны условия в программе?",
    answer: "Для выбора действий",
  },
  {
    text: "Циклы позволяют повторять действия несколько раз, не записывая одну и ту же команду вручную.",
    example: "Цикл может вывести числа от 1 до 10.",
    task: "Для чего используются циклы?",
    answer: "Для повторения действий",
  },
  {
    text: "Теперь попробуем написать простую программу на JavaScript.",
    example: 'console.log("Привет, Lumio!");',
    task: "Какая команда выводит сообщение в консоль JavaScript?",
    answer: "console.log",
  },
];

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string; number: string }>;
}) {
  await connection();

  const { id, number } = await params;
  const lessonNumber = Number(number);

  const index = lessonNumber - 1;
  const valid = Number.isInteger(lessonNumber) && index >= 0 && index < lessonTitles.length;

  if (!valid) {
    return (
      <main className="min-h-screen bg-[#080b18] p-10 text-white">
        <h1 className="text-3xl font-bold">Урок не найден</h1>
        <Link href={`/courses/${id}`} className="mt-5 inline-block text-blue-400">
          Вернуться к курсу
        </Link>
      </main>
    );
  }

  const lesson = lessonContent[index];

  return (
    <main className="min-h-screen bg-[#080b18] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            📖 Lumio<span className="text-blue-400">.</span>
          </Link>
          <Link href={`/courses/${id}`} className="text-sm text-gray-400 hover:text-white">
            Все уроки курса
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm font-semibold text-blue-400">
          УРОК {lessonNumber} ИЗ {lessonTitles.length}
        </p>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
            style={{ width: `${(lessonNumber / lessonTitles.length) * 100}%` }}
          />
        </div>

        <h1 className="mt-9 text-3xl font-bold md:text-4xl">
          {lessonTitles[index]}
        </h1>

        <section className="mt-9 rounded-2xl border border-white/10 bg-white/[0.04] p-7">
          <h2 className="text-xl font-bold">Изучаем тему</h2>
          <p className="mt-4 leading-8 text-gray-300">{lesson.text}</p>
        </section>

        <section className="mt-5 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-7">
          <h2 className="text-xl font-bold">Пример</h2>
          <p className="mt-4 leading-8 text-gray-300">{lesson.example}</p>
        </section>

        <section className="mt-5 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-7">
          <h2 className="text-xl font-bold">Проверь себя</h2>
          <p className="mt-4 text-gray-300">{lesson.task}</p>
          <p className="mt-4 text-sm text-gray-500">
            Подумай над ответом. Правильный ответ: {lesson.answer}.
          </p>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          {lessonNumber > 1 ? (
            <Link
              href={`/courses/${id}/lesson/${lessonNumber - 1}`}
              className="rounded-xl border border-white/10 px-6 py-3 hover:bg-white/10"
            >
              ← Предыдущий урок
            </Link>
          ) : <span />}

          {lessonNumber < lessonTitles.length ? (
            <Link
              href={`/courses/${id}/lesson/${lessonNumber + 1}`}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold"
            >
              Следующий урок →
            </Link>
          ) : (
            <Link
              href={`/courses/${id}`}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold"
            >
              Завершить курс ✓
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
