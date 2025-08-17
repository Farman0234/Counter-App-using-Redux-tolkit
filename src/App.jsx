import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  reset,
  incrementByAmount,
} from "./feature/Counter/CounterSlice";

function App() {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.Counter.value);
  const dispatch = useDispatch();

  function handleIncrementClick() {
    dispatch(increment());
  }

  function handleDecrementClick() {
    dispatch(decrement());
  }
  function handleResetClick() {
    dispatch(reset());
  }
  function handleIncAmountClick() {
    dispatch(incrementByAmount(amount));
  }

  return (
    <div>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white overflow-auto wrap-break-word">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-6 drop-shadow-lg">Counter App</h1>

        {/* Counter Box */}
        <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 w-80 flex flex-col items-center space-y-6">
          {/* Counter Number */}
          <div className="text-6xl font-extrabold ">{count}</div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleIncrementClick}
              className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-xl text-lg font-semibold shadow-md"
            >
              +
            </button>
            <button
              onClick={handleResetClick}
              className="px-6 py-2 bg-gray-400 hover:bg-gray-500 rounded-xl text-lg font-semibold shadow-md"
            >
              Reset
            </button>
            <button
              onClick={handleDecrementClick}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 rounded-xl text-lg font-semibold shadow-md"
            >
              -
            </button>
          </div>
          <input
            type="Number"
            value={amount}
            onChange={(e) => setAmount(e.target.value.trim())}
            placeholder="Enter Amount"
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
          />
          <button
            onClick={handleIncAmountClick}
            className="px-6 py-2 bg-gray-400 hover:bg-gray-500 rounded-xl text-lg font-semibold shadow-md"
          >
            Update
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-10 text-md opacity-80">
          Made with ❤️ by Farman <br />
          Created By Redux Toolkit
        </footer>
      </div>
    </div>
  );
}

export default App;
