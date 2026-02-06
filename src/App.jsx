import React, { useEffect, useState, useRef } from "react";
import { realData, allColors } from "./data";
import DarkVeil from "./components/DarkVeil";
import { ConfiguredParticles } from "./components/Particles";
import { ConfiguredColorBends } from "./components/ColorBends";
import { ConfiguredAurora } from "./components/Aurora";
import { ConfiguredPrism } from "./components/Prism";
import { ConfiguredLightRays } from "./components/LightRays";
import PulsingCircle from "./components/PulsingCircle";
import TimerBar from "./components/TimerBar";
import QuestionDisplay from "./components/QuestionDisplay";
import { clsx } from "clsx";
import { FaCheck } from "react-icons/fa";

const initData = {
  categories: realData.categories,
  currentCategoryId: null,
  currentQuestionId: null,
  timer: null, // seconds remaining, null when inactive
};

const setStorage = (data) => {
  window.localStorage.setItem("data", data);
};

const getStorage = () => {
  return window.localStorage.getItem("data");
};

// Pentagon positions for 5 outer categories + 1 center
const getCategoryPositions = () => {
  const positions = [];
  const centerX = 50;
  const centerY = 50;
  const radius = 32; // percentage of container for outer ring

  // 5 outer positions (pentagon)
  for (let i = 0; i < 5; i++) {
    // Start from top (-90deg) and go clockwise
    const angle = (i * 72 - 90) * (Math.PI / 180);
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    positions.push({ x, y, isCenter: false });
  }

  // Center position (index 5)
  positions.push({ x: centerX, y: centerY, isCenter: true });

  return positions;
};

const categoryPositions = getCategoryPositions();

// Generate conic gradient for pie chart effect
const getPieGradient = (colors) => {
  const segments = colors.length;
  const anglePerSegment = 360 / segments;
  const gradientStops = colors
    .map((color, i) => {
      const startAngle = i * anglePerSegment;
      const endAngle = (i + 1) * anglePerSegment;
      return `${color} ${startAngle}deg ${endAngle}deg`;
    })
    .join(", ");
  return `conic-gradient(from 0deg, ${gradientStops})`;
};

// Get a single color for multicolor categories (uses first color as fallback)
const getCategoryColor = (category) => {
  if (category.color === "multicolor") {
    return allColors[0]; // Default to first color (coral red)
  }
  return category.color;
};

// Background components mapped to categories
const backgroundComponents = [
  <ConfiguredColorBends key="colorbends" />,
  <ConfiguredParticles key="particles" />,
  <ConfiguredPrism key="prism" />,
  <ConfiguredAurora key="aurora" />,
  <ConfiguredLightRays key="lightrays" />,
  <ConfiguredColorBends key="colorbends-center" />, // Center uses ColorBends
];

function App() {
  const [gameData, setGameData] = useState(null);
  const [transitionState, setTransitionState] = useState(null);
  const [isTickPlaying, setIsTickPlaying] = useState(false);
  const [isMashupPlaying, setIsMashupPlaying] = useState(false);
  const categoryRefs = useRef({});
  const currentTransitionRef = useRef(null);
  const questionAudioRef = useRef(null);
  const dingAudioRef = useRef(null);
  const tickAudioRef = useRef(null);
  const mashupAudioRef = useRef(null);
  const admin = new URLSearchParams(window.location.search).get("admin");

  useEffect(() => {
    questionAudioRef.current = new Audio("/question.mp3");
    dingAudioRef.current = new Audio("/ding.mp3");
    tickAudioRef.current = new Audio("/tick.mp3");
    tickAudioRef.current.loop = true;
  }, []);

  useEffect(() => {
    const data = getStorage();
    if (data !== null && data !== "null") {
      setGameData(JSON.parse(data));
    } else {
      setGameData(initData);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("storage", () => {
      setGameData(JSON.parse(getStorage()));
    });
  }, []);

  // Timer countdown (admin controls the countdown)
  useEffect(() => {
    if (!admin || !gameData?.timer || gameData.timer <= 0) return;

    const interval = setInterval(() => {
      setGameData((prev) => {
        if (!prev || prev.timer === null || prev.timer <= 0) {
          return prev ? { ...prev, timer: null } : prev;
        }
        const newTimer = prev.timer - 1;
        return { ...prev, timer: newTimer <= 0 ? null : newTimer };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [admin, gameData?.timer]);

  // Play tick sound for last 8 seconds
  useEffect(() => {
    const timer = gameData?.timer;

    if (timer !== null && timer <= 8 && timer > 0) {
      if (!isTickPlaying && tickAudioRef.current) {
        tickAudioRef.current.currentTime = 0;
        tickAudioRef.current.play().catch((err) => console.error("Error playing tick:", err));
        setIsTickPlaying(true);
      }
    } else {
      if (isTickPlaying && tickAudioRef.current) {
        tickAudioRef.current.pause();
        tickAudioRef.current.currentTime = 0;
        setIsTickPlaying(false);
      }
    }
  }, [gameData?.timer, isTickPlaying]);

  // Clean up mashup audio when question changes
  useEffect(() => {
    if (mashupAudioRef.current) {
      mashupAudioRef.current.pause();
      mashupAudioRef.current = null;
    }
    setIsMashupPlaying(false);
  }, [gameData?.currentQuestionId, gameData?.currentCategoryId]);

  useEffect(() => {
    if (gameData !== null) {
      setStorage(JSON.stringify(gameData));
    }
  }, [gameData]);

  // Watch for transition triggers
  useEffect(() => {
    if (!gameData) return;

    const { transitioningToCategoryId } = gameData;

    if (transitioningToCategoryId !== null && transitioningToCategoryId !== undefined) {
      const transitionKey = `category-${transitioningToCategoryId}`;

      if (currentTransitionRef.current === transitionKey) return;

      requestAnimationFrame(() => {
        const categoryElement = categoryRefs.current[transitioningToCategoryId];

        if (categoryElement) {
          currentTransitionRef.current = transitionKey;

          const rect = categoryElement.getBoundingClientRect();
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;

          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          const transformOriginX = (centerX / viewportWidth) * 100;
          const transformOriginY = (centerY / viewportHeight) * 100;

          setTransitionState({
            startX: rect.left,
            startY: rect.top,
            startWidth: rect.width,
            startHeight: rect.height,
            transformOriginX,
            transformOriginY,
            categoryId: transitioningToCategoryId,
            color: gameData.categories[transitioningToCategoryId].color,
          });

          setTimeout(() => {
            setTransitionState(null);
            currentTransitionRef.current = null;
          }, 1200);
        }
      });
    }
  }, [gameData?.transitioningToCategoryId]);

  if (!gameData) {
    return null;
  }

  const { categories, currentCategoryId, currentQuestionId } = gameData;

  const currentCategory = currentCategoryId !== null ? categories[currentCategoryId] : null;
  const currentQuestion =
    currentQuestionId !== null && currentCategory
      ? currentCategory.questions[currentQuestionId]
      : null;

  const updateGameData = (data) => setGameData((prev) => ({ ...prev, ...data }));

  const updateCurrentQuestion = (data) => {
    const updatedQuestion = { ...currentQuestion, ...data };
    const updatedCategory = {
      ...currentCategory,
      questions: [
        ...currentCategory.questions.slice(0, currentQuestionId),
        updatedQuestion,
        ...currentCategory.questions.slice(currentQuestionId + 1),
      ],
    };
    setGameData((prev) => ({
      ...prev,
      categories: [
        ...prev.categories.slice(0, currentCategoryId),
        updatedCategory,
        ...prev.categories.slice(currentCategoryId + 1),
      ],
    }));
  };

  const backToBoard = () => {
    // Stop tick sound if playing
    if (tickAudioRef.current) {
      tickAudioRef.current.pause();
      tickAudioRef.current.currentTime = 0;
    }
    setIsTickPlaying(false);

    // Stop mashup audio if playing
    if (mashupAudioRef.current) {
      mashupAudioRef.current.pause();
      mashupAudioRef.current = null;
    }
    setIsMashupPlaying(false);

    updateGameData({
      currentCategoryId: null,
      currentQuestionId: null,
      timer: null,
    });
  };

  // Find first unplayed question in a category
  const getFirstUnplayedQuestionId = (categoryId) => {
    const category = categories[categoryId];
    const questionId = category.questions.findIndex((q) => !q.played);
    return questionId !== -1 ? questionId : null;
  };

  const handleCategoryClick = (categoryId) => {
    const questionId = getFirstUnplayedQuestionId(categoryId);

    if (questionId === null) {
      // All questions played - admin can still access via dropdown
      if (!admin) return;
    }

    if (questionAudioRef.current) {
      questionAudioRef.current.currentTime = 0;
      questionAudioRef.current.play().catch((err) => console.error("Error playing sound:", err));
    }

    updateGameData({
      transitioningToCategoryId: categoryId,
    });

    setTimeout(() => {
      updateGameData({
        currentCategoryId: categoryId,
        currentQuestionId: questionId !== null ? questionId : 0,
        transitioningToCategoryId: null,
      });
    }, 840);
  };

  const handleRevealQuestion = () => {
    updateCurrentQuestion({ revealed: true });
  };

  const handleRevealAnswer = () => {
    if (dingAudioRef.current) {
      dingAudioRef.current.play().catch((err) => console.error("Error playing ding:", err));
    }
    updateCurrentQuestion({ answerRevealed: true });
  };

  const handleMarkComplete = () => {
    updateCurrentQuestion({ played: true });
    backToBoard();
  };

  const handleQuestionSelect = (questionId) => {
    updateGameData({ currentQuestionId: questionId });
    // Reset reveal states for the new question
    const category = categories[currentCategoryId];
    const question = category.questions[questionId];
    if (!question.revealed) {
      // Question hasn't been revealed yet, keep as is
    }
  };

  const getBackground = () => {
    if (!currentQuestion) {
      return <DarkVeil />;
    }
    // Use the category's assigned background
    return backgroundComponents[currentCategoryId % backgroundComponents.length];
  };

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }} className="bg-black">
      {admin ? <DarkVeil /> : getBackground()}

      {/* Pulsing circle on question screen */}
      {currentQuestion && !admin && currentCategory && (
        <PulsingCircle
          color={getCategoryColor(currentCategory)}
          isMulticolor={currentCategory.color === "multicolor"}
          colors={allColors}
        />
      )}

      {transitionState && (
        <div
          className="question-transition-overlay"
          style={{
            position: "fixed",
            left: `${transitionState.startX}px`,
            top: `${transitionState.startY}px`,
            width: `${transitionState.startWidth}px`,
            height: `${transitionState.startHeight}px`,
            transformOrigin: `${transitionState.transformOriginX}% ${transitionState.transformOriginY}%`,
            zIndex: 9999,
            background:
              transitionState.color === "multicolor"
                ? getPieGradient(allColors)
                : transitionState.color,
            borderRadius: "50%",
          }}
        />
      )}

      <div className="h-full flex flex-col absolute top-0 left-0 w-full h-full z-10">
        <header className="m-5">
          {currentQuestion && currentCategory ? (
            <div className="flex justify-center m-5">
              <div className="relative inline-flex flex-col items-center">
                <h1
                  className="text-center text-6xl font-bold"
                  style={
                    currentCategory.color === "multicolor"
                      ? {
                          background: `linear-gradient(90deg, ${allColors.join(", ")})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          filter: "drop-shadow(0 0 20px rgba(255,255,255,0.5))",
                        }
                      : {
                          color: getCategoryColor(currentCategory),
                          textShadow: `0 0 20px ${getCategoryColor(currentCategory)}80, 0 0 40px ${getCategoryColor(currentCategory)}50`,
                        }
                  }
                >
                  {currentCategory.name}
                </h1>
                {/* Fading underline - wider than text */}
                <div
                  className="h-[2px] mt-5 rounded-full absolute -bottom-3 left-1/2 -translate-x-1/2"
                  style={{
                    width: "140%",
                    background:
                      currentCategory.color === "multicolor"
                        ? `linear-gradient(90deg, transparent 0%, ${allColors.join(", ")}, transparent 100%)`
                        : `linear-gradient(90deg, transparent 0%, ${getCategoryColor(currentCategory)} 15%, ${getCategoryColor(currentCategory)} 85%, transparent 100%)`,
                  }}
                />
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-white m-5 text-center text-6xl drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">
                Polygence X-factor
              </h1>
              <h2 className="text-white m-5 text-center text-2xl drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">
                Lucy and Adam's Game Night
              </h2>
            </>
          )}
        </header>

        <div className="flex-grow relative">
          {/* Game Board - Pentagon + Center */}
          {!currentQuestion && (
            <div className="absolute inset-0">
              {categories.map((category, categoryId) => {
                const pos = categoryPositions[categoryId];
                const hasUnplayed = category.questions.some((q) => !q.played);
                const isMulticolor = category.color === "multicolor";

                return (
                  <div
                    key={categoryId}
                    ref={(el) => {
                      if (el) {
                        categoryRefs.current[categoryId] = el;
                      } else {
                        delete categoryRefs.current[categoryId];
                      }
                    }}
                    className={clsx(
                      "absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-all duration-300 ease-out group",
                      pos.isCenter
                        ? "w-[20vmin] h-[20vmin] md:w-[22vmin] md:h-[22vmin] lg:w-[24vmin] lg:h-[24vmin]"
                        : "w-[16vmin] h-[16vmin] md:w-[18vmin] md:h-[18vmin] lg:w-[20vmin] lg:h-[20vmin]",
                      hasUnplayed
                        ? "hover:scale-110 hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]"
                        : "opacity-40"
                    )}
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      background: isMulticolor ? getPieGradient(allColors) : category.color,
                      boxShadow: isMulticolor
                        ? `0 0 50px rgba(255,255,255,0.3), inset 0 0 30px rgba(255,255,255,0.2)`
                        : `0 0 40px ${category.color}60, inset 0 0 30px rgba(255,255,255,0.2)`,
                    }}
                    onClick={() => handleCategoryClick(categoryId)}
                  >
                    {/* Inner glow effect */}
                    <div
                      className="absolute inset-2 rounded-full opacity-30"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), transparent 60%)`,
                      }}
                    />
                    {/* Number display (both admin and non-admin) */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className={clsx(
                          "text-white font-bold drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] transition-opacity duration-200",
                          admin && "group-hover:opacity-0"
                        )}
                        style={{
                          fontSize: pos.isCenter ? "8vmin" : "6vmin",
                        }}
                      >
                        {categoryId + 1}
                      </span>
                    </div>
                    {/* Admin: show category name on hover */}
                    {admin && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <span className="text-white text-lg font-bold text-center px-2 drop-shadow-lg">
                          {category.name}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Question Display */}
          {currentQuestion && (
            <div className="flex flex-col items-center justify-center h-full px-8">
              <div className="max-w-5xl w-full text-center">
                {/* Question - shared across all types */}
                <QuestionDisplay
                  question={currentQuestion.question}
                  revealed={currentQuestion.revealed}
                  color={getCategoryColor(currentCategory)}
                  admin={admin}
                />

                {/* Timer Bar - shown when question is revealed */}
                {currentQuestion.revealed && <TimerBar timer={gameData.timer} />}

                {/* Type-specific content */}

                {/* Trivia - Answer box */}
                {currentQuestion.type === "trivia" && (admin || currentQuestion.revealed) && (
                  <div
                    className="inline-block p-8 rounded-2xl transition-all duration-300"
                    style={
                      currentCategory.color === "multicolor"
                        ? {
                            background: currentQuestion.answerRevealed
                              ? `linear-gradient(135deg, ${allColors.join(", ")})`
                              : `linear-gradient(135deg, ${allColors.map((c) => c + "40").join(", ")})`,
                            border: "3px solid transparent",
                            backgroundClip: "padding-box",
                          }
                        : {
                            backgroundColor: currentQuestion.answerRevealed
                              ? getCategoryColor(currentCategory)
                              : `${getCategoryColor(currentCategory)}40`,
                            border: currentQuestion.answerRevealed
                              ? `3px solid ${getCategoryColor(currentCategory)}`
                              : `3px dashed ${getCategoryColor(currentCategory)}`,
                          }
                    }
                  >
                    <h3
                      className={clsx(
                        "text-white text-3xl md:text-4xl font-bold flex items-center gap-4 transition-opacity duration-300",
                        !currentQuestion.answerRevealed && "opacity-50"
                      )}
                    >
                      {currentQuestion.answerRevealed && <FaCheck size={40} />}
                      {admin || currentQuestion.answerRevealed
                        ? currentQuestion.answer
                        : "Waiting for answer..."}
                    </h3>
                  </div>
                )}

                {/* Multiple Choice - Options grid */}
                {currentQuestion.type === "multiple_choice" && (admin || currentQuestion.revealed) && (
                  <div
                    className={clsx(
                      "grid gap-6",
                      currentQuestion.options?.length === 2 ? "grid-cols-1 max-w-5xl mx-auto" : "grid-cols-2"
                    )}
                  >
                    {currentQuestion.options?.map((option, idx) => {
                      // Support both string options and object options with text/detail
                      const optionText = typeof option === "string" ? option : option.text;
                      const optionDetail = typeof option === "object" ? option.detail : null;
                      const isCorrect =
                        currentQuestion.answerRevealed && optionText === currentQuestion.answer;
                      const isWrong =
                        currentQuestion.answerRevealed && optionText !== currentQuestion.answer;
                      const isTwoOptions = currentQuestion.options?.length === 2;
                      return (
                        <div
                          key={idx}
                          className={clsx(
                            "flex items-center rounded-2xl text-white transition-all duration-300 overflow-hidden",
                            isCorrect && "ring-4 ring-white scale-105",
                            isWrong && "opacity-40"
                          )}
                          style={{
                            backgroundColor: isCorrect
                              ? getCategoryColor(currentCategory)
                              : `${getCategoryColor(currentCategory)}40`,
                            border: `3px solid ${getCategoryColor(currentCategory)}`,
                          }}
                        >
                          {/* Large letter */}
                          <div
                            className={clsx(
                              "flex items-center justify-center font-bold self-stretch",
                              isTwoOptions ? "text-5xl px-5 py-6" : "text-6xl px-6 py-8"
                            )}
                            style={{
                              backgroundColor: getCategoryColor(currentCategory),
                              minWidth: isTwoOptions ? "80px" : "100px",
                            }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </div>
                          {/* Option text */}
                          <div
                            className={clsx(
                              "flex-1 font-semibold text-left",
                              isTwoOptions ? "px-5 py-6 text-3xl" : "px-6 py-8 text-3xl"
                            )}
                          >
                            {optionText}
                            {currentQuestion.answerRevealed && optionDetail && (
                              <span className="ml-3 opacity-70">{optionDetail}</span>
                            )}
                            {isCorrect && <FaCheck className="inline ml-4" size={isTwoOptions ? 22 : 28} />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Statements - Statements list + Final answer */}
                {currentQuestion.type === "statements" && (admin || currentQuestion.revealed) && (
                  <>
                    {/* Statements list */}
                    <div className="flex flex-col gap-3 text-left max-w-4xl mx-auto">
                      {currentQuestion.statements?.map((statement, idx) => {
                        const revealedCount = currentQuestion.revealedStatements || 0;
                        const isRevealed = idx < revealedCount;
                        // Admin sees all statements once question is revealed
                        const isVisible = admin || isRevealed;
                        return (
                          <div
                            key={idx}
                            className={clsx(
                              "flex items-center rounded-xl text-white transition-all duration-500 overflow-hidden",
                              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8",
                              admin && !isRevealed && "opacity-50"
                            )}
                            style={{
                              backgroundColor: isVisible
                                ? `${getCategoryColor(currentCategory)}40`
                                : "transparent",
                              border: isVisible
                                ? `2px solid ${getCategoryColor(currentCategory)}`
                                : "2px solid transparent",
                            }}
                          >
                            {/* Statement number */}
                            <div
                              className={clsx(
                                "flex items-center justify-center text-3xl font-bold px-4 py-3 self-stretch transition-all duration-500",
                                isVisible ? "opacity-100" : "opacity-0"
                              )}
                              style={{
                                backgroundColor: getCategoryColor(currentCategory),
                                minWidth: "60px",
                              }}
                            >
                              {idx + 1}
                            </div>
                            {/* Statement text */}
                            <div className="flex-1 px-5 py-3 text-2xl font-medium">
                              {statement}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {/* Final answer */}
                    <div
                      className={clsx(
                        "inline-block p-8 rounded-2xl mt-8 transition-all duration-300",
                        currentQuestion.answerRevealed
                          ? "opacity-100 scale-100"
                          : admin
                            ? "opacity-50 scale-100"
                            : "opacity-0 scale-95"
                      )}
                      style={{
                        backgroundColor: getCategoryColor(currentCategory),
                        visibility: admin || currentQuestion.answerRevealed ? "visible" : "hidden",
                      }}
                    >
                      <h3 className="text-white text-3xl md:text-4xl font-bold flex items-center gap-4">
                        {currentQuestion.answerRevealed && <FaCheck size={40} />}
                        {currentQuestion.answer}
                      </h3>
                    </div>
                  </>
                )}
              </div>

              {/* Admin Controls */}
              {admin && (
                <div className="fixed bottom-8 left-8 right-8 flex flex-wrap gap-4 justify-center items-center bg-black/50 p-4 rounded-xl">
                  {/* Question selector dropdown */}
                  <select
                    className="px-4 py-2 bg-gray-700 text-white rounded max-w-xs"
                    value={currentQuestionId}
                    onChange={(e) => handleQuestionSelect(parseInt(e.target.value))}
                  >
                    {currentCategory.questions.map((q, idx) => (
                      <option key={idx} value={idx}>
                        Q{idx + 1} ({q.type}) {q.played ? "✓" : ""} - {q.question.substring(0, 40)}
                        {q.question.length > 40 ? "..." : ""}
                      </option>
                    ))}
                  </select>

                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                    disabled={currentQuestion.revealed}
                    onClick={handleRevealQuestion}
                  >
                    Reveal Question
                  </button>

                  {/* Statements type: reveal next statement button */}
                  {currentQuestion.type === "statements" && (admin || currentQuestion.revealed) && (
                    <button
                      className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors disabled:opacity-50"
                      disabled={
                        (currentQuestion.revealedStatements || 0) >=
                        (currentQuestion.statements?.length || 0)
                      }
                      onClick={() => {
                        const current = currentQuestion.revealedStatements || 0;
                        updateCurrentQuestion({ revealedStatements: current + 1 });
                      }}
                    >
                      Reveal Statement ({currentQuestion.revealedStatements || 0}/
                      {currentQuestion.statements?.length || 0})
                    </button>
                  )}

                  <button
                    className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors disabled:opacity-50"
                    disabled={!currentQuestion.revealed || currentQuestion.answerRevealed}
                    onClick={handleRevealAnswer}
                  >
                    Reveal Answer
                  </button>

                  {/* Timer controls */}
                  {gameData.timer === null ? (
                    <button
                      className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition-colors"
                      onClick={() => updateGameData({ timer: 60 })}
                    >
                      Start Timer (60s)
                    </button>
                  ) : (
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                      onClick={() => updateGameData({ timer: null })}
                    >
                      Stop Timer ({gameData.timer}s)
                    </button>
                  )}

                  {/* Audio controls for mashups */}
                  {currentQuestion.audio && (
                    <button
                      className={clsx(
                        "px-4 py-2 text-white rounded transition-colors",
                        isMashupPlaying
                          ? "bg-orange-600 hover:bg-orange-700"
                          : "bg-pink-600 hover:bg-pink-700"
                      )}
                      onClick={() => {
                        if (isMashupPlaying) {
                          // Pause
                          if (mashupAudioRef.current) {
                            mashupAudioRef.current.pause();
                          }
                          setIsMashupPlaying(false);
                        } else {
                          // Play
                          if (!mashupAudioRef.current) {
                            mashupAudioRef.current = new Audio(currentQuestion.audio);
                            mashupAudioRef.current.currentTime = currentQuestion.audioStartTime || 0;
                            mashupAudioRef.current.addEventListener("ended", () => {
                              setIsMashupPlaying(false);
                            });
                          }
                          mashupAudioRef.current.play().catch((err) => console.error("Error playing mashup:", err));
                          setIsMashupPlaying(true);
                        }
                      }}
                    >
                      {isMashupPlaying ? "⏸ Pause Music" : "▶ Play Music"}
                    </button>
                  )}

                  <button
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    onClick={handleMarkComplete}
                  >
                    Complete & Back
                  </button>

                  <button
                    className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                    onClick={backToBoard}
                  >
                    Back (no complete)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
