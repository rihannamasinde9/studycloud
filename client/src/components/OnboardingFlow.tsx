import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { IconRenderer } from "@/components/IconRenderer";
import { DEFAULT_SUBJECTS } from "@shared/schema";
import { nanoid } from "nanoid";
import { Cloud, Flame, Rocket } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: (streakGoal: number, selectedSubjects: Array<{id: string; name: string; icon: string; isCustom: boolean}>) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [streakGoal, setStreakGoal] = useState(7);
  const [selectedSubjects, setSelectedSubjects] = useState<Set<string>>(new Set(["Math", "Literature", "Personal Statement"]));
  const [customSubjectName, setCustomSubjectName] = useState("");
  const [customSubjects, setCustomSubjects] = useState<Array<{name: string; icon: string}>>([]);

  const handleSubjectToggle = (name: string) => {
    const newSelected = new Set(selectedSubjects);
    if (newSelected.has(name)) {
      newSelected.delete(name);
    } else {
      newSelected.add(name);
    }
    setSelectedSubjects(newSelected);
  };

  const handleAddCustomSubject = () => {
    if (customSubjectName.trim()) {
      setCustomSubjects([...customSubjects, { name: customSubjectName.trim(), icon: "BookOpen" }]);
      setSelectedSubjects(new Set([...selectedSubjects, customSubjectName.trim()]));
      setCustomSubjectName("");
    }
  };

  const handleComplete = () => {
    const allSubjects = [
      ...DEFAULT_SUBJECTS,
      ...customSubjects.map(s => ({ ...s, isCustom: true })),
    ];
    
    const finalSubjects = allSubjects
      .filter(s => selectedSubjects.has(s.name))
      .map(s => ({ ...s, id: nanoid() }));

    onComplete(streakGoal, finalSubjects);
  };

  const allAvailableSubjects = [...DEFAULT_SUBJECTS, ...customSubjects];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gradient-to-br from-[#667eea] to-[#764ba2] p-4">
      <div className="w-full max-w-2xl">
        {step === 1 && (
          <div className="text-center space-y-8 animate-fade-in-down">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold gradient-text">
                Welcome to Study Cloud
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-light">
                Your personal study companion that rewards your dedication
              </p>
            </div>

            <div className="flex flex-col items-center gap-6 mt-12">
              <div className="animate-pulse-slow">
                <Cloud className="w-28 h-28 md:w-32 md:h-32 text-white" />
              </div>
              <Button
                size="lg"
                data-testid="button-get-started"
                className="text-lg px-12 py-6 h-auto rounded-full bg-gradient-to-r from-primary to-secondary hover-elevate active-elevate-2"
                onClick={() => setStep(2)}
              >
                <Rocket className="mr-2" />
                Get Started
              </Button>
            </div>

            <div className="flex justify-center gap-2 mt-8">
              <div className="w-3 h-3 rounded-full bg-white"></div>
              <div className="w-3 h-3 rounded-full bg-white/30"></div>
              <div className="w-3 h-3 rounded-full bg-white/30"></div>
            </div>
          </div>
        )}

        {step === 2 && (
          <Card className="glass-card p-8 space-y-6 animate-fade-in-up">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-white">Set Your Streak Goal</h2>
              <p className="text-white/70">How many consecutive days do you want to study?</p>
            </div>

            <div className="space-y-8 py-8">
              <div className="text-center">
                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-8 py-4 border border-white/20">
                  <Flame className="w-10 h-10 text-warning" />
                  <span className="text-6xl font-bold text-white">{streakGoal}</span>
                  <span className="text-2xl text-white/80">days</span>
                </div>
              </div>

              <div className="space-y-4 px-4">
                <Slider
                  data-testid="slider-streak-goal"
                  value={[streakGoal]}
                  onValueChange={(value) => setStreakGoal(value[0])}
                  min={3}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-white/60">
                  <span>3 days</span>
                  <span>100 days</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                data-testid="button-back-to-welcome"
                className="flex-1 bg-white/10 border-white/20 text-white hover-elevate"
                onClick={() => setStep(1)}
              >
                Back
              </Button>
              <Button
                data-testid="button-continue-to-subjects"
                className="flex-1 bg-gradient-to-r from-primary to-secondary hover-elevate active-elevate-2"
                onClick={() => setStep(3)}
              >
                Continue
              </Button>
            </div>

            <div className="flex justify-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white/30"></div>
              <div className="w-3 h-3 rounded-full bg-white"></div>
              <div className="w-3 h-3 rounded-full bg-white/30"></div>
            </div>
          </Card>
        )}

        {step === 3 && (
          <Card className="glass-card p-8 space-y-6 animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-white">Choose Your Subjects</h2>
              <p className="text-white/70">Select the subjects you want to study</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {allAvailableSubjects.map((subject) => (
                  <button
                    key={subject.name}
                    data-testid={`button-subject-${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handleSubjectToggle(subject.name)}
                    className={`glass-card p-4 rounded-xl flex flex-col items-center gap-2 transition-all hover-elevate active-elevate-2 relative ${
                      selectedSubjects.has(subject.name)
                        ? "ring-2 ring-white bg-white/25"
                        : ""
                    }`}
                  >
                    <IconRenderer iconName={subject.icon} size={40} className="text-white" />
                    <span className="text-white font-medium text-sm text-center">{subject.name}</span>
                    {selectedSubjects.has(subject.name) && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-white/20">
                <Label htmlFor="custom-subject" className="text-white font-medium">
                  Add Custom Subject
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="custom-subject"
                    data-testid="input-custom-subject"
                    placeholder="e.g., Physics, Art, Chemistry"
                    value={customSubjectName}
                    onChange={(e) => setCustomSubjectName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddCustomSubject()}
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                  <Button
                    data-testid="button-add-custom-subject"
                    onClick={handleAddCustomSubject}
                    disabled={!customSubjectName.trim()}
                    className="bg-white/10 border border-white/20 text-white hover-elevate"
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                data-testid="button-back-to-goal"
                className="flex-1 bg-white/10 border-white/20 text-white hover-elevate"
                onClick={() => setStep(2)}
              >
                Back
              </Button>
              <Button
                data-testid="button-complete-setup"
                className="flex-1 bg-gradient-to-r from-primary to-secondary hover-elevate active-elevate-2"
                onClick={handleComplete}
                disabled={selectedSubjects.size === 0}
              >
                Complete Setup
              </Button>
            </div>

            <div className="flex justify-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white/30"></div>
              <div className="w-3 h-3 rounded-full bg-white/30"></div>
              <div className="w-3 h-3 rounded-full bg-white"></div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
