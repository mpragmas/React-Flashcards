import { useState } from "react";

type Question = {
  id: number;
  question: string;
  answer: string;
};

const questions: Question[] = [
  {
    id: 3457,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1297,
    question: "How to pass data from parent to child components?",
    answer: "Props",
  },
  {
    id: 9103,
    question: "How to give components memory?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completely synchronised with state?",
    answer: "Controlled element",
  },
];

export default function FlashCards() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  function handleClick(id: number) {
    setSelectedId(id !== selectedId ? id : null);
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {questions.map((q) => (
        <div
          key={q.id}
          onClick={() => handleClick(q.id)}
          className={`border rounded-lg aspect-[2/1] flex items-center justify-center text-center p-5 cursor-pointer transition duration-200 ${
            selectedId === q.id
              ? "border-red-600 bg-red-600 text-white font-bold"
              : "border-gray-200 bg-gray-100"
          }`}
        >
          <p>{selectedId === q.id ? q.answer : q.question}</p>
        </div>
      ))}
    </div>
  );
}
