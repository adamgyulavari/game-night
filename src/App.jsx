import React, { useEffect, useState } from "react";
import { realData } from "./data";

const initData = {
  categories: realData.categories,
  currentCategoryId: null,
  currentQuestionId: null,
  showX: false,
  showSelectTeam: false,
  teams: {
    'Csapat 1': 0,
    'Csapat 2': 0,
    'Csapat 3': 0,
  },
};

// show the table
// show question category
// show question
// show answers
// reveal answers
// keep track of score for teams

const setStorage = (data) => {
  window.localStorage.setItem("data", data);
};

const getStorage = () => {
  return window.localStorage.getItem("data");
};

function App() {
  const [gameData, setGameData] = useState(null);
  const admin = new URLSearchParams(window.location.search).get("admin");

  useEffect(() => {
    const data = getStorage();
    setGameData(initData);
    // if (data !== null && data !== "null") {
      // setGameData(JSON.parse(data));
    // } else {
    // }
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
    });
  };

  return (
    <div className="bg-gray-900 h-full flex flex-col">
      {showX && (
        <div className="over" onClick={() => updateGameData({ showX: false })}>
          <div className="center">❌</div>
        </div>
      )}
      {showSelectTeam && (
        <div className="over">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h4 className="text-xl font-semibold mb-4">Select the team who scores the point</h4>
            {Object.keys(teams).map((teamName) => (
              <button
                key={teamName}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors my-3 w-full"
                onClick={() => {
                  updateTeamScore(teamName, currentQuestion.point);
                  updateCurrentQuestion({ played: true });
                  backToBoard();
                  updateGameData({ showSelectTeam: false });
                }}
              >
                {teamName}
              </button>
            ))}
            <button
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors mt-4 w-full"
              onClick={() => updateGameData({ showSelectTeam: false })}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <header className="m-5">
        <h3 className="text-blue-600 m-5 text-center text-2xl font-bold">Játék és Muzsika 120 percben</h3>
      </header>
      <div className="flex flex-row flex-grow justify-around gap-8">
        <div className="flex flex-col flex-grow mx-8">
          {!currentQuestion && (
            <div className="board">
              {categories.map((category, categoryId) => (
                <div className="flex flex-col" key={categoryId}>
                  <h2 className="text-white text-center text-xl font-semibold mb-4">
                    {category.name}
                  </h2>
                  {category.questions.map((question, questionId) => (
                    <div
                      key={questionId}
                      className={`bg-white rounded-lg shadow-md flex my-6 p-6 justify-center items-center clickable ${
                        question.played && "bg-gray-900 text-white/50"
                      }`}
                      onClick={() => {
                        updateGameData({
                          currentCategoryId: categoryId,
                          currentQuestionId: questionId,
                        });
                      }}
                    >
                      <h3 className="m-0 text-2xl font-bold">{question.point}</h3>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {currentQuestion && (
            <>
              <div className="question flex-grow">
                <h3 className="text-gray-600 text-xl mb-4">
                  {currentCategory.name} ({currentQuestion.type}){" "}
                  {currentQuestion.point} pontért
                </h3>
                {(currentQuestion.revealed || admin) && (
                  <h1 className={`text-white my-8 text-4xl font-bold ${!currentQuestion.revealed && "opacity-50"}`}>
                    {currentQuestion.question}
                  </h1>
                )}
                {currentQuestion.revealed && currentQuestion.type === "ff" && (
                  <div className="grid gap-5 answer-container">
                    {currentQuestion.answers.map((answer, answerId) => (
                      <div
                        key={answerId}
                        className={`bg-white rounded-lg shadow-md flex flex-row justify-between p-4 ${
                          admin && !answer.revealed && "unrevealed"
                        }`}
                      >
                        <h4 className="m-4 text-lg">
                          {answerId + 1}.{" "}
                          {(answer.revealed || admin) && answer.answer}
                        </h4>
                        {admin && (
                          <button
                            disabled={answer.revealed}
                            className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => {
                              updateAnswer(answerId, { revealed: true });
                            }}
                          >
                            Reveal
                          </button>
                        )}
                        {!admin && answer.revealed && (
                          <div className="px-4 py-2 bg-blue-600 text-white rounded font-bold">
                            {answer.points}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {currentQuestion.type !== "ff" &&
                  (currentQuestion.answerRevealed || admin) && (
                    <div className="flex justify-center flex-col items-center">
                      <div className={`bg-green-600 text-white text-4xl font-bold p-8 rounded-lg shadow-md ${!currentQuestion.answerRevealed && "opacity-50"}`}>
                        <h1 className="m-0">✅ {currentQuestion.answer}</h1>
                      </div>
                        {currentQuestion.videoId && admin && (
                          <div className="flex items-center gap-8 mt-8">
                          <iframe 
                            width="560" 
                            height="315" 
                            src={`https://www.youtube.com/embed/${currentQuestion.videoId}?start=${currentQuestion.videoStart}`}
                            title="YouTube video player" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            referrerPolicy="strict-origin-when-cross-origin" 
                            allowFullScreen 
                            className="mt-8"
                          ></iframe>
                           <div className="text-white mt-8 w-1/2">{currentQuestion.funfact}</div>
                          </div>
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
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors mx-5"
                      onClick={() => {
                        updateGameData({ showSelectTeam: true });
                      }}
                    >
                      Question completed
                    </button>
                    <button 
                      className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors" 
                      onClick={backToBoard}
                    >
                      Back
                    </button>
                  </div>
                  <button
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    onClick={() => updateGameData({ showX: true })}
                  >
                    Show X
                  </button>
                </div>
              )}
            </>
          )}
        </div>
        <div className="scores mx-10">
          <h4 className="text-white text-xl font-semibold mb-4">Pontok</h4>
          <div className="grid score-table gap-2">
            {orderedTeams.map((team, index) => (
              <React.Fragment key={index}>
                <div className="text-white/50 flex justify-end items-center pr-2">
                  {team.score}
                </div>
                <div className="text-blue-600 font-semibold">{team.name}</div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
