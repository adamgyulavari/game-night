import "./polygence.css";
import "./App.css";
import { useEffect, useState } from "react";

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
    <div className="bg-dark h-100 d-flex flex-column">
      {showX && (
        <div className="over" onClick={() => updateGameData({ showX: false })}>
          <div className="center">❌</div>
        </div>
      )}
      {showSelectTeam && (
        <div className="over">
          <div className="card p-8">
            <h4>Select the team who scores the point</h4>
            {Object.keys(teams).map((teamName) => (
              <button
                className="btn my-3"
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
              className="btn btn-danger"
              onClick={() => updateGameData({ showSelectTeam: false })}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <header className="m-5">
        <h3 className="text-primary m-5 text-center">Játék és Muzsika 120 percben</h3>
      </header>
      <div className="d-flex flex-row flex-grow-1 justify-content-around gap-8">
        <div className="d-flex flex-column flex-grow-1 mx-8">
          {!currentQuestion && (
            <div className="board row">
              {categories.map((category, categoryId) => (
                <div className="col" key={categoryId}>
                  <h2 className="text-white text-center">
                    {category.name}
                  </h2>
                  {category.questions.map((question, questionId) => (
                    <div
                      key={questionId}
                      className={`card d-flex my-6 p-6 justify-content-center align-items-center clickable ${
                        question.played && "bg-dark text-white-50"
                      }`}
                      onClick={() => {
                        updateGameData({
                          currentCategoryId: categoryId,
                          currentQuestionId: questionId,
                        });
                      }}
                    >
                      <h3 className="m-0">{question.point}</h3>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {currentQuestion && (
            <>
              <div className="question flex-grow-1">
                <h3 className="text-secondary">
                  {currentCategory.name} ({currentQuestion.type}){" "}
                  {currentQuestion.point} pontért
                </h3>
                {(currentQuestion.revealed || admin) && (
                  <h1 className={`text-white my-8 ${!currentQuestion.revealed && "opacity-50"}`}>
                    {currentQuestion.question}
                  </h1>
                )}
                {currentQuestion.revealed && currentQuestion.type === "ff" && (
                  <div className="d-grid gap-5 answer-container">
                    {currentQuestion.answers.map((answer, answerId) => (
                      <div
                        key={answerId}
                        className={`card d-flex flex-row justify-content-between ${
                          admin && !answer.revealed && "unrevealed"
                        }`}
                      >
                        <h4 className="m-4">
                          {answerId + 1}.{" "}
                          {(answer.revealed || admin) && answer.answer}
                        </h4>
                        {admin && (
                          <button
                            disabled={answer.revealed}
                            className="btn btn-warning"
                            onClick={() => {
                              updateAnswer(answerId, { revealed: true });
                            }}
                          >
                            Reveal
                          </button>
                        )}
                        {!admin && answer.revealed && (
                          <div className="btn btn-primary bold">
                            {answer.points}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {currentQuestion.type !== "ff" &&
                  (currentQuestion.answerRevealed || admin) && (
                    <div className="d-flex justify-content-center flex-column align-items-center">
                      <div className={`card bg-success h1 p-8 ${!currentQuestion.answerRevealed && "opacity-50"}`}>
                        <h1 className="m-0">✅ {currentQuestion.answer}</h1>
                      </div>
                        {currentQuestion.videoId && admin && (
                          <div className="d-flex align-items-center gap-8">
                          <iframe width="560" height="315" src={`https://www.youtube.com/embed/${currentQuestion.videoId}?start=${currentQuestion.videoStart}`}
                           title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen className="mt-8"></iframe>
                           <div className="text-white mt-8 w-50">{currentQuestion.funfact}</div>
                          </div>
                        )}
                    </div>
                  )}
              </div>
              {admin && (
                <div className="actions d-flex flex-row my-10 justify-content-between">
                  <div className="d-flex flex-row">
                    {currentQuestion.type !== "ff" && (
                      <button
                        disabled={
                          currentQuestion.answerRevealed ||
                          !currentQuestion.revealed
                        }
                        className="btn btn-warning me-5"
                        onClick={() => {
                          updateCurrentQuestion({ answerRevealed: true });
                        }}
                      >
                        Reveal answer
                      </button>
                    )}
                    <button
                      className="btn btn-danger"
                      disabled={currentQuestion.revealed}
                      onClick={() => {
                        updateCurrentQuestion({ revealed: true });
                      }}
                    >
                      Reveal question
                    </button>
                    <button
                      className="btn btn-primary mx-5"
                      onClick={() => {
                        updateGameData({ showSelectTeam: true });
                      }}
                    >
                      Question completed
                    </button>
                    <button className="btn btn-secondary" onClick={backToBoard}>
                      Back
                    </button>
                  </div>
                  <button
                    className="btn btn-danger"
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
          <h4 className="text-white">Pontok</h4>
          <div className="d-grid score-table gap-2">
            {orderedTeams.map((team) => (
              <>
                <div className="col text-white-50 d-flex justify-content-end">
                  {team.score}
                </div>
                <div className="col text-primary">{team.name}</div>
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
