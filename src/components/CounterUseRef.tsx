import { useEffect, useRef, useState, type JSX } from "react";

const CounterUseRef = (): JSX.Element => {
  const countRef = useRef<number>(0);
  const stepRef = useRef<number>(1);
  const [, forceRender] = useState<boolean>(false);

  const date = new Date("June 21, 2027");
  date.setDate(date.getDate() + countRef.current);

  useEffect(() => forceRender((prev) => !prev), [countRef.current]);

  function handleChange(value: number) {
    countRef.current += value;
    //forceRender((prev) => !prev);
  }

  function handleReset() {
    countRef.current = 0;
    stepRef.current = 1;
  }

  return (
    <div>
      <div className="flex flex-col justify-center items-center">
        <input
          type="range"
          min="0"
          max="10"
          defaultValue={stepRef.current}
          className="w-[200px]"
          onChange={(e) => {
            stepRef.current = Number(e.target.value);
          }}
        />
        <span>Step: {stepRef.current}</span>
      </div>

      <div className="space-x-2 mt-2">
        <button
          className="bg-gray-600 text-white p-2 rounded-2xl"
          onClick={() => handleChange(-stepRef.current)}
        >
          -
        </button>
        <input
          type="text"
          defaultValue={countRef.current}
          className="border border-amber-950 rounded-xl p-1"
          onChange={(e) => {
            countRef.current = Number(e.target.value);
          }}
        />
        <button
          className="bg-gray-600 text-white p-2 rounded-2xl"
          onClick={() => handleChange(stepRef.current)}
        >
          +
        </button>
      </div>

      <p className="mt-2">
        {countRef.current === 0
          ? "Today is "
          : countRef.current > 0
          ? `${countRef.current} days from today is `
          : `${Math.abs(countRef.current)} days ago was `}
        <span>{date.toDateString()}</span>
      </p>

      {(countRef.current !== 0 || stepRef.current !== 1) && (
        <button
          className="bg-gray-600 text-white p-2 rounded-2xl px-4 mt-2"
          onClick={handleReset}
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default CounterUseRef;
