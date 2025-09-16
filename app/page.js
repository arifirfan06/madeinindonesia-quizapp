"use client";
import { useState, useEffect } from "react";

const quizData = [
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris"], answer: "Paris" },
  { question: "Which language runs in a web browser?", options: ["Python", "Java", "JavaScript"], answer: "JavaScript" },
  { question: "Who is the founder of Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg"], answer: "Bill Gates" },
  { question: "Which year did World War II end?", options: ["1942", "1945", "1950"], answer: "1945" },
  { question: "What is 5 + 7?", options: ["10", "11", "12"], answer: "12" },
  { question: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Saturn"], answer: "Mars" },
  { question: "Who wrote 'Hamlet'?", options: ["Charles Dickens", "William Shakespeare", "Tolstoy"], answer: "William Shakespeare" },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Pacific"], answer: "Pacific" },
  { question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide"], answer: "Carbon Dioxide" },
  { question: "Which company developed the iPhone?", options: ["Google", "Apple", "Samsung"], answer: "Apple" },
];

const QUESTION_TIME = 10; // seconds per question

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  // ✅ Load saved state on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("quizState"));
    if (saved) {
      setCurrent(saved.current);
      setScore(saved.score);
      setShowScore(saved.showScore);
      setTimeLeft(saved.timeLeft);
    }
  }, []);

  // ✅ Save state whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "quizState",
      JSON.stringify({ current, score, showScore, timeLeft })
    );
  }, [current, score, showScore, timeLeft]);

  // ✅ Timer logic
  useEffect(() => {
    if (showScore) return; // stop timer if quiz ended
    if (timeLeft === 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showScore]);

  const handleAnswer = (selected) => {
    if (selected === quizData[current].answer) {
      setScore(score + 1);
    }
    handleNext();
  };

  const handleNext = () => {
    const nextQ = current + 1;
    if (nextQ < quizData.length) {
      setCurrent(nextQ);
      setTimeLeft(QUESTION_TIME);
    } else {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setShowScore(false);
    setTimeLeft(QUESTION_TIME);
    localStorage.removeItem("quizState"); // clear saved progress
  };

  // ✅ Progress bar calculations
  const timeProgress = ((QUESTION_TIME - timeLeft) / QUESTION_TIME) * 100;
  const questionProgress = ((current + 1) / quizData.length) * 100;

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        margin: "auto",
        textAlign: "center",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
      className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-500"
    >
      <div className="p-6 border rounded-lg shadow-lg bg-white dark:bg-gray-800 max-w-3xl text-center mx-auto w-full">
        <h1 className="text-2xl font-bold mb-4">Quiz App</h1>

        {/* Question Progress Bar */}
        <div className="w-full bg-gray-300 rounded-full h-3 mb-4 dark:bg-gray-700">
          <div
            className="bg-blue-500 h-3 rounded-full transition-all"
            style={{ width: `${questionProgress}%` }}
          ></div>
        </div>
        <p className="text-sm mb-4">
          Question {current + 1} of {quizData.length}
        </p>

        {showScore ? (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Your Score: {score} / {quizData.length}
            </h2>
            <button
              className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              onClick={handleRestart}
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <p className="mb-4 text-lg">{quizData[current].question}</p>
            <div>
              {quizData[current].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  className="block w-full bg-gray-200 dark:bg-gray-700 hover:bg-blue-400 dark:hover:bg-blue-500 text-black dark:text-white px-4 py-2 rounded-lg mb-2 cursor-pointer transition-all"
                >
                  {option}
                </button>
              ))}
            </div>

            {/* Timer Progress Bar */}
            <div className="w-full bg-gray-300 rounded-full h-3 mt-6 dark:bg-gray-700">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{ width: `${100 - timeProgress}%` }}
              ></div>
            </div>
            <p className="mt-2">⏳ Time left: <b>{timeLeft}s</b></p>
          </div>
        )}
      </div>
    </div>
  );
}
