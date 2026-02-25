import React, { useState, useEffect } from 'react';

const EmojiChefGame = () => {
  // Game questions data
  const questions = [
    { emojis: ['🍅', '🧀', '🍕'], answer: 'пицца' },
    { emojis: ['🍌'], answer: 'банан' },
    { emojis: ['🥩', '🍖'], answer: 'мясо' },
    { emojis: ['🍦', '🍧'], answer: 'мороженое' },
    { emojis: ['🍔', '🍟', '🥤'], answer: 'фастфуд' },
    { emojis: ['🍣', '🍱'], answer: 'суши' },
    { emojis: ['🍝', '🍄'], answer: 'паста' },
    { emojis: ['🥚', '🍳'], answer: 'яичница' },
    { emojis: ['🍎'], answer: 'яблоко' },
    { emojis: ['🍰', '🎂'], answer: 'торт' }
  ];

  // Game state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Current question
  const currentQuestion = questions[currentQuestionIndex];

  // Handle input change
  const handleInputChange = (e) => {
    if (!gameOver) {
      setInputValue(e.target.value);
    }
  };

  // Check the answer
  const checkAnswer = () => {
    if (gameOver) return;

    const userAnswer = inputValue.trim().toLowerCase();
    const correctAnswer = currentQuestion.answer.toLowerCase();

    if (userAnswer === correctAnswer) {
      setMessage('Верно!');
      setScore(prevScore => prevScore + 1);

      // Move to next question after delay
      setTimeout(() => {
        nextQuestion();
      }, 1000);
    } else {
      setMessage('Неверно! Игра окончена');
      setGameOver(true);
    }
  };

  // Move to next question
  const nextQuestion = () => {
    setIsAnimating(true);
    
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      } else {
        // Start over if we've reached the end
        setCurrentQuestionIndex(0);
      }
      
      setInputValue('');
      setMessage('');
      setIsAnimating(false);
    }, 300);
  };

  // Start a new game
  const startNewGame = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setInputValue('');
    setMessage('');
    setGameOver(false);
    setIsAnimating(false);
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (gameOver) {
        startNewGame();
      } else {
        checkAnswer();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-yellow-500 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-md w-full transform transition-all duration-300 hover:shadow-3xl">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
          Эмодзи-Шеф
        </h1>

        {/* Score */}
        <div className="flex justify-between items-center mb-6">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            Счёт: <span className="text-xl">{score}</span>
          </div>
        </div>

        {/* Emojis display */}
        <div className={`flex justify-center space-x-4 mb-8 min-h-[120px] items-center ${isAnimating ? 'animate-pulse' : ''}`}>
          {currentQuestion.emojis.map((emoji, index) => (
            <div 
              key={index} 
              className="text-6xl md:text-7xl transform transition-transform duration-300 hover:scale-110"
            >
              {emoji}
            </div>
          ))}
        </div>

        {/* Input area */}
        <div className="mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Введите название блюда..."
            disabled={gameOver}
            className={`w-full px-4 py-3 rounded-xl text-lg border-2 focus:outline-none focus:ring-2 focus:ring-orange-400 ${
              gameOver 
                ? 'bg-gray-100 border-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-white border-orange-300 text-gray-800'
            }`}
          />
        </div>

        {/* Message */}
        {message && (
          <div className={`text-center mb-4 text-lg font-semibold ${
            message.includes('Верно') ? 'text-green-600' : 'text-red-600'
          }`}>
            {message}
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col space-y-3">
          {!gameOver ? (
            <button
              onClick={checkAnswer}
              disabled={!inputValue.trim()}
              className={`py-3 px-6 rounded-xl text-white font-bold text-lg shadow-lg transform transition-all duration-200 ${
                !inputValue.trim()
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              Проверить
            </button>
          ) : (
            <button
              onClick={startNewGame}
              className="py-3 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-lg rounded-xl shadow-lg hover:from-blue-600 hover:to-indigo-700 hover:scale-[1.02] transform transition-all duration-200 active:scale-[0.98]"
            >
              Новая игра
            </button>
          )}
        </div>

        {/* Game instructions */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Угадай блюдо или продукт по эмодзи!
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-white text-center">
        <p className="font-medium">Соберите как можно больше очков!</p>
      </div>
    </div>
  );
};

export default EmojiChefGame;