"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

type Question = {
  text: string;
  options: string[];
  answer: string;
};

const questions: Question[] = [
  {
    text: "What is your favorite type of food?",
    options: ["Meat", "Vegetables", "Grains", "Fruits", "Anything"],
    answer: "Meat",
  },
  {
    text: "How do you prefer to spend a weekend?",
    options: ["Sleeping", "Playing outside", "Reading", "Exploring", "Staying home"],
    answer: "Playing outside",
  },
  {
    text: "Which of these words best describes you?",
    options: ["Curious", "Loyal", "Playful", "Independent", "Gentle"],
    answer: "Playful",
  },
  {
    text: "What is your favorite type of music?",
    options: ["Classical", "Rock", "Pop", "Jazz", "None"],
    answer: "Rock",
  },
  {
    text: "Which of these activities do you enjoy most?",
    options: ["Running", "Swimming", "Hunting", "Chasing", "Sleeping"],
    answer: "Running",
  },
];

const animalScores: Record<string, number> = {
  cat: 0,
  dog: 0,
  fox: 0,
  hamster: 0,
  horse: 0,
};

const animalImages: Record<string, string> = {
  cat: "/cat.png",
  dog: "/dog.png",
  fox: "/fox.png",
  hamster: "/hamster.png",
  horse: "/horse.png",
};

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const shuffle = (arr: string[]) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const handleAnswer = (choice: string) => {
    const newAnswers = [...answers, choice];
    setAnswers(newAnswers);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (selected: string[]) => {
    const scores = { ...animalScores };
    selected.forEach((choice) => {
      if (choice === questions[0].answer) scores.dog++;
      if (choice === questions[1].answer) scores.horse++;
      if (choice === questions[2].answer) scores.fox++;
      if (choice === questions[3].answer) scores.cat++;
      if (choice === questions[4].answer) scores.hamster++;
    });
    const best = Object.entries(scores).reduce((a, b) => (b[1] > a[1] ? b : a))[0];
    setResult(best);
  };

  const retake = () => {
    setCurrent(0);
    setAnswers([]);
    setResult(null);
  };

  if (result) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">You are a {result}!</h2>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <img
            src={animalImages[result]}
            alt={result}
            width={256}
            height={256}
            className="mb-4"
          />
          <p className="text-center">
            Based on your answers, you share the most traits with a {result}.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Share text={`I am a ${result}! ${url}`} />
          <Button onClick={retake}>Retake Quiz</Button>
        </CardFooter>
      </Card>
    );
  }

  const currentQuestion = questions[current];
  const shuffledOptions = shuffle(currentQuestion.options);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h2 className="text-xl font-semibold">
          Question {current + 1} of {questions.length}
        </h2>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{currentQuestion.text}</p>
        <div className="flex flex-col gap-2">
          {shuffledOptions.map((opt) => (
            <Button key={opt} onClick={() => handleAnswer(opt)} variant="outline">
              {opt}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
