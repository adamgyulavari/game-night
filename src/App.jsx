import React, { useEffect, useState, useRef } from "react";
import { realData } from "./data";
import ReactPlayer from "react-player";
import DarkVeil from "./components/DarkVeil";
import { ConfiguredHyperspeed } from "./components/HyperSpeed";
import { ConfiguredParticles } from "./components/Particles";
import { ConfiguredColorBends } from "./components/ColorBends";
import { ConfiguredAurora } from "./components/Aurora";
import { ConfiguredPrism } from "./components/Prism";
import { ConfiguredLightRays } from "./components/LightRays";
import { clsx } from "clsx";
import { ImCross } from "react-icons/im";
import { FaCheck } from "react-icons/fa";


const initData = {
  categories: realData.categories,
  currentCategoryId: null,
  currentQuestionId: null,
  showX: false,
  wrongAnswerCount: 0,
  showSelectTeam: false,
  activeTeam: null,
  bonusPoint: false,
  timer: null,
  teams: {
    'Dalhenger': 0,
    'Holnap ugyanitt': 0,
    'MAMI': 0,
  },
};

const setStorage = (data) => {
  window.localStorage.setItem("data", data);
};

const getStorage = () => {
  return window.localStorage.getItem("data");
};

function App() {
  const [gameData, setGameData] = useState(null);
  const [transitionState, setTransitionState] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const questionRefs = useRef({});
  const currentTransitionRef = useRef(null);
  const buzzerAudioRef = useRef(null);
  const dingAudioRef = useRef(null);
  const questionAudioRef = useRef(null);
  const playerRef = useRef(null);
  const admin = new URLSearchParams(window.location.search).get("admin");

  useEffect(() => {
    buzzerAudioRef.current = new Audio("/buzzer2.mp3");
    dingAudioRef.current = new Audio("/ding.mp3");
    questionAudioRef.current = new Audio("/question.mp3");
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (playerRef.current) {
          playerRef.current.pause();
        }
        setGameData((prev) => prev ? { ...prev, timer: 10 } : prev);
      } else if (e.code === 'KeyP') {
        e.preventDefault();
        if (playerRef.current) {
          playerRef.current.play();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Timer countdown (only admin controls the countdown)
  useEffect(() => {
    if (!admin || !gameData?.timer || gameData.timer <= 0) return;

    const interval = setInterval(() => {
      setGameData((prev) => {
        if (!prev || prev.timer === null || prev.timer <= 1) {
          return prev ? { ...prev, timer: null } : prev;
        }
        return { ...prev, timer: prev.timer - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [admin, gameData?.timer]);

  useEffect(() => {
    if (!gameData) return;
    
    const { categories, currentCategoryId, currentQuestionId } = gameData;
    const currentCategory = currentCategoryId !== null ? categories[currentCategoryId] : null;
    const currentQuestion = currentQuestionId !== null && currentCategory
      ? currentCategory.questions[currentQuestionId]
      : null;

    if (currentQuestion?.videoId) {
      if (!activeVideo || activeVideo.videoId !== currentQuestion.videoId) {
        setActiveVideo({
          videoId: currentQuestion.videoId,
          videoStart: currentQuestion.videoStart || 0,
        });
      }
    }
  }, [gameData, activeVideo]);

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

  useEffect(() => {
    if (gameData !== null) {
      setStorage(JSON.stringify(gameData));
    }
  }, [gameData]);

  // Watch for transition triggers from gameData (synced across screens)
  useEffect(() => {
    if (!gameData) {
      return;
    }

    const { transitioningToCategoryId, transitioningToQuestionId } = gameData;
    
    if (transitioningToCategoryId !== null && transitioningToCategoryId !== undefined && 
        transitioningToQuestionId !== null && transitioningToQuestionId !== undefined) {
      const transitionKey = `${transitioningToCategoryId}-${transitioningToQuestionId}`;
      
      // Prevent duplicate transitions
      if (currentTransitionRef.current === transitionKey) {
        return;
      }

      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        // Find the question element on this screen
        const questionElement = questionRefs.current[transitionKey];
        
        if (questionElement) {
          currentTransitionRef.current = transitionKey;
          
          const rect = questionElement.getBoundingClientRect();
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;
          
          // Calculate the center of the clicked element relative to viewport
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          
          // Calculate transform origin as percentage
          const transformOriginX = (centerX / viewportWidth) * 100;
          const transformOriginY = (centerY / viewportHeight) * 100;
          
          // Store transition data for this screen
          setTransitionState({
            startX: rect.left,
            startY: rect.top,
            startWidth: rect.width,
            startHeight: rect.height,
            transformOriginX,
            transformOriginY,
            categoryId: transitioningToCategoryId,
            questionId: transitioningToQuestionId,
          });

          // Clear transition state after animation completes
          setTimeout(() => {
            setTransitionState(null);
            currentTransitionRef.current = null;
          }, 1200);
        }
      });
    }
  }, [gameData?.transitioningToCategoryId, gameData?.transitioningToQuestionId]);

  if (!gameData) {
    return null;
  }

  const {
    categories,
    currentCategoryId,
    currentQuestionId,
    showX,
    showSelectTeam,
    teams,
    bonusPoint,
    wrongAnswerCount,
    activeTeam,
  } = gameData;

  const orderedTeams = Object.keys(teams)
    .map((teamName) => ({
      name: teamName,
      score: teams[teamName],
    }))
    .sort((a, b) => b.score - a.score);

  const currentCategory =
    currentCategoryId !== null ? categories[currentCategoryId] : null;
  const currentQuestion =
    currentQuestionId !== null && currentCategory
      ? currentCategory.questions[currentQuestionId]
      : null;

  const updateGameData = (data) =>
    setGameData((prev) => ({ ...prev, ...data }));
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

  const updateTeamScore = (team, score) => {
    updateGameData({
      teams: { ...gameData.teams, [team]: gameData.teams[team] + score },
    });
  };

  const updateAnswer = (answerId, data) => {
    const updatedAnswer = {
      ...currentQuestion.answers[answerId],
      ...data,
    };
    updateCurrentQuestion({
      answers: [
        ...currentQuestion.answers.slice(0, answerId),
        updatedAnswer,
        ...currentQuestion.answers.slice(answerId + 1),
      ],
    });
  };

  const backToBoard = () => {
    updateGameData({
      currentCategoryId: null,
      currentQuestionId: null,
      wrongAnswerCount: 0,
    });
  };

  const handleQuestionClick = (categoryId, questionId, _) => {
    if (questionAudioRef.current) {
      questionAudioRef.current.currentTime = 0;
      questionAudioRef.current.play().catch(err => console.error("Error playing question sound:", err));
    }
    
    updateGameData({
      transitioningToCategoryId: categoryId,
      transitioningToQuestionId: questionId,
    });

    setTimeout(() => {
      updateGameData({
        currentCategoryId: categoryId,
        currentQuestionId: questionId,
        transitioningToCategoryId: null,
        transitioningToQuestionId: null,
      });
    }, 840);
  };

  const getBackground = () => {
    if (!currentQuestion) {
      return <DarkVeil />
    }
    if (currentQuestion.type === "minigame") {
      return <ConfiguredHyperspeed />
    }
    const categoryMap = {
      "Folytatás": <ConfiguredColorBends />,
      "Szívecske": <ConfiguredParticles />,
      "És a színpadon!": <ConfiguredPrism />,
      "Mellékes": <ConfiguredAurora />,
      "Püré": <ConfiguredLightRays />,
    };
    return categoryMap[currentCategory.name];

  }

  const playDing = () => {
    if (dingAudioRef.current) {
      dingAudioRef.current.play().catch(err => console.error("Error playing ding sound:", err));
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }} className="bg-black">
      {admin ? <DarkVeil /> : getBackground()}
      {transitionState && (
        <div
          className="question-transition-overlay"
          style={{
            position: 'fixed',
            left: `${transitionState.startX}px`,
            top: `${transitionState.startY}px`,
            width: `${transitionState.startWidth}px`,
            height: `${transitionState.startHeight}px`,
            transformOrigin: `${transitionState.transformOriginX}% ${transitionState.transformOriginY}%`,
            zIndex: 9999,
          }}
        />
      )}
      <div className="h-full flex flex-col absolute top-0 left-0 w-full h-full z-10">
        {showX && (
          <div className="over" onClick={() => updateGameData({ showX: false })}>
            <div className="center flex gap-2">
              {Array(wrongAnswerCount).fill(null).map((_, index) => (
                <ImCross key={index} className="text-red-500" size={250} />
              ))}
            </div>
          </div>
        )}
        {showSelectTeam && admin && (
          <div className="over">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h4 className="text-xl font-semibold mb-4">Select the team who scores the point</h4>
              {Object.keys(teams).map((teamName) => (
                <button
                  key={teamName}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors my-3 w-full"
                  onClick={() => {
                    if (bonusPoint) {
                      updateTeamScore(teamName, 100);
                      updateGameData({ bonusPoint: false, showSelectTeam: false });
                    }
                    else {
                      updateTeamScore(teamName, currentQuestion.point);
                      updateCurrentQuestion({ played: true });
                      backToBoard();
                      updateGameData({ showSelectTeam: false, activeTeam: teamName });
                    }
                  }}
                >
                  {teamName}
                </button>
              ))}
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors mt-4 w-full"
                onClick={() => updateGameData({ showSelectTeam: false, bonusPoint: false })}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        <header className="m-5">
          <h1 className="text-white m-5 text-center text-6xl drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">
            {currentQuestion ? `${currentCategory.name} ${currentQuestion.point} pontért` : "Játék és Muzsika 120 percben"}
            {admin && currentQuestion && (
              <span className="text-gray-400 text-xl ml-4">
                {currentQuestion.type}
              </span>)}
          </h1>
        </header>
        <div className="flex flex-row flex-grow justify-around gap-8">
          <div className="flex flex-col flex-grow mx-8 relative">
            <div 
              className={clsx(
                "grid grid-rows-6 grid-flow-col auto-cols-fr gap-4 items-center transition-all duration-300 ease-in-out",
                currentQuestion 
                  ? "opacity-0 pointer-events-none absolute inset-0" 
                  : "opacity-100 pointer-events-auto"
              )}
            >
              {categories.map((category, categoryId) => (
                <>
                  <h2 
                    className="text-white text-center text-3xl font-semibold mb-0 transition-opacity duration-300 ease-in-out opacity-0"
                    style={!currentQuestion ? { transitionDelay: '0ms', opacity: 1 } : {}}
                  >
                    {category.name}
                  </h2>
                  {category.questions.map((question, questionId) => {
                    const questionKey = `${categoryId}-${questionId}`;
                    const rowIndex = questionId + 1; // Row 0 is header, so questions start at 1
                    return (
                      <div
                        key={questionId}
                        ref={(el) => {
                          if (el) {
                            questionRefs.current[questionKey] = el;
                          } else {
                            delete questionRefs.current[questionKey];
                          }
                        }}
                        className={
                          clsx(
                            "backdrop-blur-sm border rounded-full text-white flex p-6 justify-center items-center clickable transition-opacity duration-300 ease-in-out opacity-0",
                            question.played ? "bg-white/0 border-white/10 text-white/30" : "bg-white/10 border-white/50 hover:bg-white/20 hover:scale-105 hover:border-white/70"
                          )}
                        style={!currentQuestion ? { transitionDelay: `${rowIndex * 100}ms`, opacity: 1 } : {}}
                        onClick={(e) => {
                          if (!question.played) {
                            handleQuestionClick(categoryId, questionId, e);
                          }
                        }}
                      >
                        <h3 className="m-0 text-4xl font-momo">{question.point}</h3>
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
            {currentQuestion && (
              <>
                <div className="question flex-grow">
                  {(currentQuestion.revealed || admin) && (
                    <h1 className={`text-white my-8 text-4xl font-bold [text-shadow:_0_0_10px_rgba(0,0,0,0.9),_0_0_20px_rgba(0,0,0,0.8),_0_0_40px_rgba(0,0,0,0.7),_2px_2px_4px_rgba(0,0,0,1)] ${!currentQuestion.revealed && "opacity-50"}`}>
                      {currentQuestion.question}
                    </h1>
                  )}
                  {gameData.timer !== null && (
                    <div className="w-full max-w-2xl mx-auto mb-8">
                      <div className="h-4 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-400 to-red-500 rounded-full transition-all duration-1000 ease-linear"
                          style={{ width: `${(gameData.timer / 10) * 100}%` }}
                        />
                      </div>
                      <div className="text-white text-center text-2xl font-bold mt-2">{gameData.timer}</div>
                    </div>
                  )}
                  {currentQuestion.revealed && currentQuestion.type === "ff" && (
                    <div className="grid gap-5 answer-container">
                      {currentQuestion.answers.map((answer, answerId) => (
                        <div
                          key={answerId}
                          className={clsx("rounded-lg shadow-md flex flex-row justify-between p-4 items-center transition-all duration-300 ease-out",
                            !answer.revealed && "bg-white/40",
                            answer.revealed && "revealed"
                          )}
                        >
                          <h4 className="m-4 text-2xl">
                            {answerId + 1}.{" "}
                            {(answer.revealed || admin) && answer.answer}
                          </h4>
                          {admin && !answer.revealed && (
                            <button
                              disabled={answer.revealed}
                              className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              onClick={() => {
                                playDing();
                                updateAnswer(answerId, { revealed: true });
                              }}
                            >
                              Reveal
                            </button>
                          )}
                          {answer.revealed && (
                            <div className="px-4 py-2 bg-blue-600 text-white rounded-full font-momo text-2xl">
                              {answer.points}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {currentQuestion.type !== "ff" &&
                    (currentQuestion.answerRevealed || admin) && (
                      <div className="flex justify-center flex-col items-center max-w-[800px]">
                        <div className={`bg-green-600 text-white text-4xl font-bold p-8 rounded-lg shadow-md ${!currentQuestion.answerRevealed && "opacity-50"}`}>
                          <h1 className="m-0 flex items-center"><FaCheck className="text-white mr-6" size={50} /> {currentQuestion.answer}</h1>
                        </div>
                        {currentQuestion.funfact && admin && (
                          <div className="text-white mt-3 text-xl">{currentQuestion.funfact}</div>
                        )}
                      </div>
                    )}
                </div>
                {admin && (
                  <div className="actions flex flex-row my-10 justify-between">
                    <div className="flex flex-row gap-4">
                      {currentQuestion.type !== "ff" && (
                        <button
                          disabled={
                            currentQuestion.answerRevealed ||
                            !currentQuestion.revealed
                          }
                          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mr-5"
                          onClick={() => {
                            playDing();
                            updateCurrentQuestion({ answerRevealed: true });
                          }}
                        >
                          Reveal answer
                        </button>
                      )}
                      <button
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={currentQuestion.revealed}
                        onClick={() => {
                          updateCurrentQuestion({ revealed: true });
                        }}
                      >
                        Reveal question
                      </button>
                      <button
                        className="px-4 py-2 bg-lime-600 text-white rounded hover:bg-lime-700 transition-colors mx-5"
                        onClick={() => {
                          updateGameData({ showSelectTeam: true });
                        }}
                      >
                        Question completed
                      </button>
                      <button
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors mx-5"
                        onClick={() => {
                          updateGameData({ showSelectTeam: true, bonusPoint: true });
                        }}
                      >
                        Bonus 100
                      </button>
                      <button
                        className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                        onClick={backToBoard}
                      >
                        Back
                      </button>
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                      onClick={() => {
                        if (buzzerAudioRef.current) {
                          buzzerAudioRef.current.play().catch(err => console.error("Error playing buzzer sound:", err));
                        }
                        updateGameData({ showX: true, wrongAnswerCount: wrongAnswerCount + 1 });
                      }}
                    >
                      Show X
                    </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          <div className="mx-10 min-w-[200px]">
            <div className="flex flex-col justify-center items-center">
              <h4 className="text-white text-xl text-center font-semibold mb-4 mt-0">Pontok</h4>
              <div className="text-lg">
                {orderedTeams.map((team, index) => (
                  <div key={index} className={clsx("cursor-pointer p-2 m-2 flex flex-col justify-center items-center rounded-3xl bg-gradient-to-r from-purple-500/30 to-purple-800/30 min-w-[200px] border-2", activeTeam === team.name ? "border-white from-purple-500/50 to-pink-500/50" : "border-white/0")} onClick={() => updateGameData({ activeTeam: team.name })}>
                    <div className="text-white/70 font-semibold">{team.name}</div>
                    <div className="text-white font-momo font-bold text-4xl drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                      {team.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {activeVideo && admin && (
          <div className="fixed bottom-4 right-4 z-50 flex items-start gap-4 bg-black/80 p-4 rounded-lg">
            <ReactPlayer
              ref={playerRef}
              key={activeVideo.videoId}
              src={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
              controls
              width={400}
              height={225}
              onEnded={() => setActiveVideo(null)}
              config={{
                youtube: {
                  start: activeVideo.videoStart || 0,
                },
              }}
            />
            <button
              className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
              onClick={() => setActiveVideo(null)}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
