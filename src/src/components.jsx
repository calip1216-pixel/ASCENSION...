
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
