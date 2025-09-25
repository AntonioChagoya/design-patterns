import { useState } from "react";

export function CounterType1() {
  const { count, increase, decrease } = useCounter();

  return (
    <div
      id="counter"
      className="flex flex-col items-center gap-4 bg-gray-700 rounded-lg p-5"
    >
      <h1 className="text-4xl font-bold">{count}</h1>
      <div className="flex gap-2">
        <button
          onClick={decrease}
          className="px-4 py-2 bg-gray-600 rounded cursor-pointer"
        >
          Decrement
        </button>
        <button
          onClick={increase}
          className="px-4 py-2 bg-green-600 rounded cursor-pointer"
        >
          Increment
        </button>
      </div>
    </div>
  );
}
export function CounterType2() {
  const { count, increase, decrease } = useCounter();

  return (
    <div>
      <div className="flex gap-2">
        <button
          onClick={decrease}
          className="px-4  bg-gray-600 rounded cursor-pointer"
        >
          -
        </button>
        <h1 className="text-4xl font-bold bg-gray-500 px-2 rounded inline-block w-20 text-center">
          {count}
        </h1>
        <button
          onClick={increase}
          className="px-4  bg-green-600 rounded cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  );
}

function useCounter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  // useEffect(() => {}, []);

  return { count, increase, decrease };
}
