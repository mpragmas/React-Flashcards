import { useState, type JSX } from "react";

const CounterUseState = (): JSX.Element => {
  const [count, setCount] = useState<number>(0);
  const [step, setStep] = useState<number>(1);

  function handleReset() {
    setCount(0);
    setStep(1);
  }

  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);

  return (
    <div className="">
      <div className="flex flex-col justify-center items-center">
        <input
          type="range"
          min="0"
          max="10"
          className="w-[200px]"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        <span>Step: {step}</span>
      </div>

      <div className="space-x-2">
        <button
          className="bg-gray-600 text-white p-2 rounded-2xl cursor-pointer"
          onClick={() => setCount((c) => c - step)}
        >
          -
        </button>
        <input
          type="text"
          value={count}
          className="border border-amber-950 rounded-xl p-1"
          onChange={(e) => setCount(Number(e.target.value))}
        />
        <button
          className="bg-gray-600 text-white p-2 rounded-2xl cursor-pointer"
          onClick={() => setCount((c) => c + step)}
        >
          +
        </button>
      </div>

      <p>
        <span className="">
          {count === 0
            ? "Today is "
            : count > 0
            ? `${count} days from today is `
            : `${Math.abs(count)} days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>

      {count !== 0 || step !== 1 ? (
        <div>
          <button
            className="bg-gray-600 text-white p-2 rounded-2xl cursor-pointer px-4"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default CounterUseState;
