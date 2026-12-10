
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

import React, { useState } from "react";
import {
  Zap, Target, Flame, Trophy, Clock,
  Dumbbell, ChevronRight, ChevronLeft,
  Check, Lock, Search, Play, Star,
  Shield, Timer, Plus, Trash2, X
} from "lucide-react";

import { bodyParts, difficulties } from "./data";

function Progress({ value }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{width: `${value}%`}} />
    </div>
  );
}

function Header({ eyebrow, title, description }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Stat({ icon, label, value, sub }) {
  return (
    <div className="panel">
      <div className="stat-icon">{icon}</div>
      <span className="stat-label">{label}</span>
      <strong className="stat-number rank-number">{value}</strong>
      <span className="stat-sub">{sub}</span>
    </div>
  );
}

function QuestCard({ quest, index, onStart, completed = false }) {
  return (
    <div className={`quest-card ${completed ? "completed" : ""}`}>
      <div className="quest-card-top">
        <span className="quest-index">QUEST #{index}</span>
        <span className={`difficulty ${quest.difficulty.toLowerCase()}`}>
          {quest.difficulty}
        </span>
      </div>
      <h3>{quest.name}</h3>
      <p>{quest.description}</p>
      <div className="quest-info">
        <span><Zap size={14}/> +{quest.xp} XP</span>
        <span><Clock size={14}/> {quest.duration}</span>
      </div>
      <button
        className={completed ? "secondary-btn full" : "primary-btn full"}
        onClick={onStart}
        disabled={completed}
      >
        {completed ? "QUEST CLEARED" : "ACCEPT QUEST"}
        {completed ? <Check size={15}/> : <ChevronRight size={15}/>}
      </button>
    </div>
  );
}

function ExerciseCard({ exercise, onClick }) {
  return (
    <div className="exercise-card" onClick={onClick}>
      <div className="exercise-art">
        <Dumbbell size={32}/>
        <span>{exercise.body.toUpperCase()}</span>
      </div>
      <div className="exercise-content">
        <div className="card-topline">
          <span className={`difficulty ${exercise.difficulty.toLowerCase()}`}>
            {exercise.difficulty}
          </span>
          <span className="xp-text">+30 XP</span>
        </div>
        <h3>{exercise.name}</h3>
        <p>{exercise.description}</p>
        <div className="exercise-meta">
          <span>{exercise.body}</span>
          <span>{exercise.reps}</span>
        </div>
      </div>
    </div>
  );
}

export function Dashboard({
  player, level, rank, progress,
  navigate, quests, exercises,
  completed, startQuest
}) {
  const available = quests.filter(
    q => !completed.includes(q.id)
  ).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">WELCOME BACK, HUNTER</span>
          <h1>YOUR <span>ASCENSION</span><br/>BEGINS NOW.</h1>
          <p>Every rep brings you closer to your next evolution.</p>
          <button className="primary-btn" onClick={() => navigate("Quests")}>
            <Zap size={16}/> VIEW QUESTS
          </button>
        </div>
        <div className="hero-emblem">
          <div className="emblem-ring">⚔</div>
          <span className="emblem-caption">AWAKEN YOUR POWER</span>
        </div>
        <div className="hero-decoration">ASCENSION</div>
      </section>

      <div className="stat-grid">
        <Stat icon={<Shield/>} label="CURRENT RANK" value={rank} sub="Hunter classification"/>
        <Stat icon={<Zap/>} label="TOTAL XP" value={player.xp.toLocaleString()} sub="Experience earned"/>
        <Stat icon={<Trophy/>} label="LEVEL" value={level} sub="Keep evolving"/>
        <Stat icon={<Flame/>} label="STREAK" value={`${player.streak} DAYS`} sub="Consistency matters"/>
      </div>

      <div className="dashboard-grid">
        <div className="panel xp-panel">
          <div className="panel-heading">
            <h3>EXP PROGRESSION</h3>
            <Zap className="red-icon"/>
          </div>
          <div className="xp-numbers">
            <strong>{player.xp % 500}</strong>
            <span>/ 500 XP</span>
          </div>
          <Progress value={progress}/>
          <div className="between">
            <span>LEVEL {level}</span>
            <span>LEVEL {level + 1}</span>
          </div>
          <p className="muted">Earn XP by completing quests and mastering skills.</p>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h3>QUICK ACCESS</h3>
            <Target className="red-icon"/>
          </div>
          <div className="quick-actions">
            {["Workouts","Skills","Custom Builder","Achievements"].map(name => (
              <button key={name} onClick={() => navigate(name)}>
                <ChevronRight size={16}/>
                {name}
                <ChevronRight size={15}/>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="content-heading">
        <div>
          <span className="eyebrow">YOUR NEXT CHALLENGE</span>
          <h2>AVAILABLE QUESTS</h2>
        </div>
        <button className="text-action" onClick={() => navigate("Quests")}>
          ALL QUESTS <ChevronRight size={15}/>
        </button>
      </div>

      <div className="quest-grid">
        {available.map((quest,i) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            index={i+1}
            onStart={() => startQuest(quest)}
          />
        ))}
      </div>

      <div className="content-heading">
        <div>
          <span className="eyebrow">TRAIN YOUR WAY</span>
          <h2>EXERCISE LIBRARY</h2>
        </div>
        <button className="text-action" onClick={() => navigate("Workouts")}>
          EXPLORE <ChevronRight size={15}/>
        </button>
      </div>

      <div className="exercise-grid">
        {exercises.slice(0,3).map(exercise => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onClick={() => navigate("Workouts")}
          />
        ))}
      </div>
    </>
  );
}
