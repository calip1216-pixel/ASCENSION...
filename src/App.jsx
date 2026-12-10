
import React, { useEffect, useState } from "react";
import {
  Home, Swords, Dumbbell, Trophy, Zap, User,
  Settings, Plus, ChevronRight, ChevronLeft,
  Flame, Shield, Clock, Check, Target, Timer
} from "lucide-react";

import "./styles.css";
import {
  exercises,
  quests,
  skills,
  achievements,
  ranks,
  bodyParts,
  difficulties
} from "./data";

const DEFAULT_PLAYER = {
  name: "Hunter",
  avatar: "⚔️",
  xp: 0,
  completedQuests: [],
  completedSkills: [],
  unlockedAchievements: [],
  completedWorkouts: 0,
  streak: 0,
  lastActive: "",
  difficulty: "Beginner",
  accent: "#a3162b"
};

function loadData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function getLevel(xp) {
  return Math.floor(xp / 500) + 1;
}

function getRank(level) {
  return [...ranks]
    .reverse()
    .find(rank => level >= rank.level)?.name || "F";
}

export default function App() {
  const [player, setPlayer] = useState(
    () => loadData("ascension-player", DEFAULT_PLAYER)
  );

  const [customWorkouts, setCustomWorkouts] = useState(
    () => loadData("ascension-custom", [])
  );

  const [page, setPage] = useState("Dashboard");
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [questStep, setQuestStep] = useState(0);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const [bodyFilter, setBodyFilter] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");

  const [notice, setNotice] = useState("");
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerInput, setTimerInput] = useState(60);

  const [showMenu, setShowMenu] = useState(false);

  const level = getLevel(player.xp);
  const rank = getRank(level);
  const currentXP = player.xp % 500;
  const progress = currentXP / 500 * 100;

  useEffect(() => {
    localStorage.setItem(
      "ascension-player",
      JSON.stringify(player)
    );
  }, [player]);

  useEffect(() => {
    localStorage.setItem(
      "ascension-custom",
      JSON.stringify(customWorkouts)
    );
  }, [customWorkouts]);

  useEffect(() => {
    if (!timerRunning) return;

    const interval = setInterval(() => {
      setTimer(old => {
        if (old <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return old - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerRunning]);

  function notify(message) {
    setNotice(message);
    setTimeout(() => setNotice(""), 2500);
  }

  function navigate(destination) {
    setPage(destination);
    setSelectedQuest(null);
    setSelectedExercise(null);
    setShowMenu(false);
  }

  function addXP(amount) {
    setPlayer(old => {
      const newXP = old.xp + amount;

      if (getLevel(newXP) > getLevel(old.xp)) {
        setTimeout(() => notify("LEVEL UP! YOUR POWER HAS INCREASED!"), 100);
      }

      return { ...old, xp: newXP };
    });
  }

  function completeQuest(quest) {
    if (player.completedQuests.includes(quest.id)) return;

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    const streak =
      player.lastActive === today
        ? player.streak
        : player.lastActive === yesterday
          ? player.streak + 1
          : 1;

    setPlayer(old => ({
      ...old,
      xp: old.xp + quest.xp,
      completedQuests: [...old.completedQuests, quest.id],
      completedWorkouts: old.completedWorkouts + 1,
      streak,
      lastActive: today
    }));

    setSelectedQuest(null);
    setQuestStep(0);

    notify(`QUEST CLEARED! +${quest.xp} XP`);
  }

  function completeSkill(skill) {
    if (player.completedSkills.includes(skill.id)) return;

    setPlayer(old => ({
      ...old,
      xp: old.xp + 200,
      completedSkills: [...old.completedSkills, skill.id]
    }));

    notify("SKILL MASTERED! +200 XP");
  }

  function finishWorkout() {
    addXP(30);

    setPlayer(old => ({
      ...old,
      completedWorkouts: old.completedWorkouts + 1
    }));

    notify("WORKOUT COMPLETE! +30 XP");
  }

  // Achievement checking
  useEffect(() => {
    const conditions = {
      1: player.completedQuests.length >= 1,
      2: level >= 5,
      3: player.completedQuests.length >= 10,
      4: player.completedSkills.length >= 1,
      5: player.streak >= 7,
      6: level >= 10
    };

    const earned = achievements.filter(item =>
      conditions[item.id] &&
      !player.unlockedAchievements.includes(item.id)
    );

    if (earned.length) {
      setPlayer(old => ({
        ...old,
        xp: old.xp + earned.reduce((sum, item) => sum + item.xp, 0),
        unlockedAchievements: [
          ...old.unlockedAchievements,
          ...earned.map(item => item.id)
        ]
      }));

      notify(`ACHIEVEMENT UNLOCKED: ${earned[0].name}`);
    }
  }, [
    player.completedQuests.length,
    player.completedSkills.length,
    player.streak,
    level
  ]);

  const filteredExercises = exercises.filter(item => {
    const matchesBody =
      bodyFilter === "All" || item.body === bodyFilter;

    const matchesDifficulty =
      difficulty === "All" || item.difficulty === difficulty;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return matchesBody && matchesDifficulty && matchesSearch;
  });

  const navigation = [
    ["Dashboard", Home],
    ["Quests", Swords],
    ["Workouts", Dumbbell],
    ["Skills", Zap],
    ["Achievements", Trophy],
    ["Custom Builder", Plus],
    ["Profile", User]
  ];

  return (
    <div
      className="app-shell"
      style={{ "--accent": player.accent }}
    >
      <aside className={`sidebar ${showMenu ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <strong>ASCENSION</strong>
            <span>CALISTHENICS SYSTEM</span>
          </div>
        </div>

        <div className="sidebar-player">
          <div className="mini-avatar">{player.avatar}</div>
          <div>
            <strong>{player.name}</strong>
            <span>RANK {rank} · LEVEL {level}</span>
          </div>
        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav>
          {navigation.map(([name, Icon]) => (
            <button
              key={name}
              className={`nav-item ${page === name ? "active" : ""}`}
              onClick={() => navigate(name)}
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span>EXPERIENCE</span>
          <strong>{player.xp.toLocaleString()} XP</strong>
          <Progress value={progress} />
          <p>● SYSTEM OPERATIONAL</p>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setShowMenu(!showMenu)}
          >
            ☰
          </button>

          <span>ASCENSION / {page.toUpperCase()}</span>

          <button
            className="top-avatar"
            onClick={() => navigate("Profile")}
          >
            {player.avatar}
          </button>
        </header>

        <div className="page-content">
          {selectedQuest ? (
            <QuestRunner
              quest={selectedQuest}
              step={questStep}
              setStep={setQuestStep}
              onComplete={() => {
                if (selectedQuest.custom) {
                  finishWorkout();
                  setSelectedQuest(null);
                } else {
                  completeQuest(selectedQuest);
                }
              }}
              onBack={() => setSelectedQuest(null)}
            />
          ) : (
            <>
              {page === "Dashboard" && (
                <Dashboard
                  player={player}
                  level={level}
                  rank={rank}
                  progress={progress}
                  navigate={navigate}
                  quests={quests}
                  exercises={exercises}
                  completed={player.completedQuests}
                  startQuest={setSelectedQuest}
                />
              )}

              {page === "Quests" && (
                <QuestsPage
                  quests={quests}
                  completed={player.completedQuests}
                  startQuest={setSelectedQuest}
                  player={player}
                />
              )}

              {page === "Workouts" && (
                <WorkoutsPage
                  exercises={filteredExercises}
                  search={search}
                  setSearch={setSearch}
                  bodyFilter={bodyFilter}
                  setBodyFilter={setBodyFilter}
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                  setSelectedExercise={setSelectedExercise}
                />
              )}

              {page === "Skills" && (
                <SkillsPage
                  skills={skills}
                  player={player}
                  completeSkill={completeSkill}
                  bodyFilter={bodyFilter}
                  setBodyFilter={setBodyFilter}
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                />
              )}

              {page === "Achievements" && (
                <AchievementsPage
                  achievements={achievements}
                  player={player}
                />
              )}

              {page === "Custom Builder" && (
                <CustomBuilder
                  exercises={exercises}
                  customWorkouts={customWorkouts}
                  setCustomWorkouts={setCustomWorkouts}
                  startWorkout={workout => {
                    setSelectedQuest({
                      id: workout.id,
                      name: workout.name,
                      xp: 50,
                      custom: true,
                      exercises: workout.exercises
                        .map(id => exercises.find(e => e.id === id))
                        .filter(Boolean)
                    });
                    setQuestStep(0);
                  }}
                />
              )}

              {page === "Profile" && (
                <ProfilePage
                  player={player}
                  setPlayer={setPlayer}
                  level={level}
                  rank={rank}
                  reset={() => {
                    if (window.confirm("Reset all progress?")) {
                      setPlayer(DEFAULT_PLAYER);
                      setCustomWorkouts([]);
                      notify("PLAYER DATA RESET");
                    }
                  }}
                />
              )}
            </>
          )}

          <div className="utility-row">
            <RestTimer
              timer={timer}
              setTimer={setTimer}
              running={timerRunning}
              setRunning={setTimerRunning}
              timerInput={timerInput}
              setTimerInput={setTimerInput}
            />

            <div className="panel system-panel">
              <span className="eyebrow">SYSTEM MESSAGE</span>
              <h3>YOUR POTENTIAL IS UNLIMITED.</h3>
              <p>Train. Recover. Evolve. Repeat.</p>
            </div>
          </div>

          <footer>
            ASCENSION SYSTEM · TRAIN WITH PURPOSE · VERSION 1.0
          </footer>
        </div>
      </main>

      {selectedExercise && (
        <ExerciseModal
          exercise={selectedExercise}
          close={() => setSelectedExercise(null)}
        />
      )}

      {notice && <div className="toast">⚡ {notice}</div>}
    </div>
  );
}

// Reusable progress bar
function Progress({ value }) {
  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
