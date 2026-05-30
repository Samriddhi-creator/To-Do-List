"use client"
import { useState } from 'react';

export default function Home() {
  // 1. Tell TypeScript that tasks is an array of strings
  const [tasks, setTasks] = useState<string[]>([]);
  const [task, setTask] = useState<string>("");
  const [error, setError] = useState<string>("");

  // 2. Add the correct React FormEvent type to 'e'
  const handlesubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (task.trim() === "") {
      setError("Task is required");
    } else {
      setError("");
      setTasks((prevTasks) => [...prevTasks, task.trim()]);
      setTask("");
    }
  };

  // 3. Tell TypeScript that indexToRemove is a number
  const handleRemoveTask = (indexToRemove: number) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(indexToRemove, 1);
    setTasks(updatedTasks);

    alert("Task finished!");
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-black flex min-h-screen items-center justify-center p-6">

      <div className="bg-white/90 backdrop-blur-md w-full max-w-xl p-8 rounded-2xl shadow-2xl flex flex-col items-center">

        <h1 className="text-5xl font-extrabold bg-amber-400 p-3 rounded-xl shadow-md text-center w-full max-w-sm">
          To Do List
        </h1>

        <form onSubmit={handlesubmit} className="flex flex-col mt-10 text-3xl items-center justify-center w-full">
          <label className="font-semibold text-gray-800">Enter your task</label>
          {error && <p className="text-red-600 text-lg font-medium mt-2">⚠️ {error}</p>}
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="bg-white mt-4 border-2 border-gray-300 focus:border-purple-500 outline-none p-3 rounded-xl text-xl w-full transition-all"
            placeholder="What's next?"
          />
          <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-bold mt-4 w-full p-3 rounded-xl shadow-md transition-all active:scale-[0.98] text-xl">
            + ADD New Task
          </button>
        </form>

        <hr className="border-gray-200 w-full my-8" />

        <div className="w-full">
          <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">
            My Tasks (Click to Finish):
          </h2>

          {tasks.length === 0 ? (
            <p className="text-lg text-gray-500 text-center py-4">No tasks added yet!</p>
          ) : (
            <ul className="flex flex-col gap-3 max-h-64 overflow-y-auto pr-1">
              {tasks.map((individualTask, index) => (
                <li
                  key={index}
                  onClick={() => handleRemoveTask(index)}
                  className="bg-gray-50 hover:bg-red-50 text-xl p-4 rounded-xl shadow border-l-8 border-amber-400 cursor-pointer transition-all flex justify-between items-center break-all"
                  title="Click to mark as finished"
                >
                  <span>{individualTask}</span>
                  <span className="text-xs text-gray-400 opacity-0 hover:opacity-100 transition-opacity">Done?</span>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div >
  );
}