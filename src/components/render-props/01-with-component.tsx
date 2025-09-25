import { useState } from "react";

type Props = {
  render?: (
    increase: () => void,
    decrease: () => void,
    count: number
  ) => React.ReactNode;
};

function Counter({ render }: Props) {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  return (
    <>
      {/* Custom rendered UI */}
      {render && render(increase, decrease, count)}

      {/* Default/fallback UI */}
      {!render && (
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
      )}
    </>
  );
}

export default Counter;
