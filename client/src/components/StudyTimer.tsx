import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MOTIVATIONAL_QUOTES, type Subject } from "@shared/schema";

interface StudyTimerProps {
  subjects: Subject[];
  onSessionComplete: (subject: string, duration: number, points: number) => void;
}

export function StudyTimer({ subjects, onSessionComplete }: StudyTimerProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [sessionLength, setSessionLength] = useState(30);
  const [breakLength, setBreakLength] = useState(5);
  const [timeLeft, setTimeLeft] = useState(sessionLength * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [quote, setQuote] = useState(MOTIVATIONAL_QUOTES[0]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (subjects.length > 0 && !selectedSubject) {
      setSelectedSubject(subjects[0].name);
    }
  }, [subjects, selectedSubject]);

  useEffect(() => {
    const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    
    if (!isBreak && startTimeRef.current) {
      const actualDuration = sessionLength;
      const points = Math.floor(actualDuration * 2);
      onSessionComplete(selectedSubject, actualDuration, points);
      
      setIsBreak(true);
      setTimeLeft(breakLength * 60);
    } else {
      setIsBreak(false);
      setTimeLeft(sessionLength * 60);
    }
  };

  const handleStart = () => {
    if (!isRunning && !isBreak) {
      startTimeRef.current = Date.now();
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(sessionLength * 60);
    startTimeRef.current = null;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const progress = isBreak
    ? ((breakLength * 60 - timeLeft) / (breakLength * 60)) * 100
    : ((sessionLength * 60 - timeLeft) / (sessionLength * 60)) * 100;

  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <Card className="glass-card p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white flex items-center gap-2">
        <i className="fas fa-clock gradient-text"></i>
        <span className="gradient-text">Study Timer</span>
      </h2>

      <div className="space-y-4">
        <div>
          <Label htmlFor="subject-select" className="text-white font-medium mb-2 block">
            Select Subject
          </Label>
          <Select value={selectedSubject} onValueChange={setSelectedSubject} disabled={isRunning}>
            <SelectTrigger
              id="subject-select"
              data-testid="select-subject"
              className="bg-white/10 border-white/20 text-white"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card/95 backdrop-blur-lg border-white/20">
              {subjects.map((subject) => (
                <SelectItem
                  key={subject.id}
                  value={subject.name}
                  data-testid={`option-subject-${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-white hover:bg-white/10"
                >
                  {subject.icon} {subject.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="session-length" className="text-white font-medium mb-2 block">
              Session (min)
            </Label>
            <Input
              id="session-length"
              data-testid="input-session-length"
              type="number"
              min={10}
              max={120}
              step={10}
              value={sessionLength}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setSessionLength(val);
                if (!isRunning && !isBreak) {
                  setTimeLeft(val * 60);
                }
              }}
              disabled={isRunning}
              className="bg-white/10 border-white/20 text-white"
            />
          </div>
          <div>
            <Label htmlFor="break-length" className="text-white font-medium mb-2 block">
              Break (min)
            </Label>
            <Input
              id="break-length"
              data-testid="input-break-length"
              type="number"
              min={1}
              max={30}
              value={breakLength}
              onChange={(e) => setBreakLength(parseInt(e.target.value))}
              disabled={isRunning}
              className="bg-white/10 border-white/20 text-white"
            />
          </div>
        </div>
      </div>

      <div className="relative w-52 h-52 mx-auto">
        <svg className="w-full h-full -rotate-90">
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
          <circle
            cx="104"
            cy="104"
            r="90"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx="104"
            cy="104"
            r="90"
            stroke="url(#progressGradient)"
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-bold text-white tabular-nums" data-testid="text-timer-display">
            {formatTime(timeLeft)}
          </div>
          {isBreak && (
            <div className="text-sm text-success font-medium mt-1">Break Time</div>
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-center flex-wrap">
        {!isRunning && (
          <Button
            data-testid="button-start-timer"
            onClick={handleStart}
            className="bg-gradient-to-r from-primary to-secondary hover-elevate active-elevate-2"
          >
            <i className="fas fa-play mr-2"></i>
            Start
          </Button>
        )}
        {isRunning && (
          <Button
            data-testid="button-pause-timer"
            onClick={handlePause}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover-elevate"
          >
            <i className="fas fa-pause mr-2"></i>
            Pause
          </Button>
        )}
        <Button
          data-testid="button-reset-timer"
          onClick={handleReset}
          variant="outline"
          className="bg-white/10 border-white/20 text-white hover-elevate"
        >
          <i className="fas fa-redo mr-2"></i>
          Reset
        </Button>
      </div>

      <div className="glass-card p-4 rounded-xl border border-white/20 relative">
        <div className="absolute top-3 left-3 text-4xl text-primary/50">"</div>
        <p className="text-white/90 italic text-center px-6 pt-4" data-testid="text-quote">
          {quote.text}
        </p>
        <p className="text-white/60 text-sm text-right mt-2 pr-2" data-testid="text-quote-author">
          - {quote.author}
        </p>
      </div>
    </Card>
  );
}
