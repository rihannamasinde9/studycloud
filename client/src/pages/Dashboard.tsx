import { useState, useEffect } from "react";
import { storage } from "@/lib/storage";
import { OnboardingFlow } from "@/components/OnboardingFlow";
import { RankBadge } from "@/components/RankBadge";
import { StudyTimer } from "@/components/StudyTimer";
import { PointsWallet } from "@/components/PointsWallet";
import { RewardsStore } from "@/components/RewardsStore";
import { StudyHistory } from "@/components/StudyHistory";
import { SubjectManager } from "@/components/SubjectManager";
import { Confetti } from "@/components/Confetti";
import { type UserSettings, type Subject, type Reward, type StudySession } from "@shared/schema";
import { nanoid } from "nanoid";
import { format, parseISO, isToday, differenceInDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [userSettings, setUserSettings] = useState<UserSettings>(storage.getUserSettings());
  const [showConfetti, setShowConfetti] = useState(false);
  const [pointsAnimation, setPointsAnimation] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    storage.saveUserSettings(userSettings);
  }, [userSettings]);

  useEffect(() => {
    updateStreakIfNeeded();
  }, []);

  const updateStreakIfNeeded = () => {
    const now = new Date();
    const todayStr = format(now, "yyyy-MM-dd");

    if (userSettings.studyDates.some((date) => isToday(parseISO(date)))) {
      return;
    }

    if (userSettings.lastStudyDate) {
      const lastStudyDate = parseISO(userSettings.lastStudyDate);
      const daysDiff = differenceInDays(now, lastStudyDate);

      if (daysDiff > 1) {
        setUserSettings((prev) => ({
          ...prev,
          currentStreak: 0,
        }));
      }
    }
  };

  const handleCompleteOnboarding = (
    streakGoal: number,
    selectedSubjects: Subject[]
  ) => {
    setUserSettings({
      ...userSettings,
      hasCompletedOnboarding: true,
      streakGoal,
      subjects: selectedSubjects,
    });

    toast({
      title: "Welcome to Study Cloud!",
      description: "Your study journey begins now. Let's achieve your goals!",
    });
  };

  const handleSessionComplete = (subject: string, duration: number, points: number) => {
    const now = new Date();
    const todayStr = format(now, "yyyy-MM-dd");
    const hadStudiedToday = userSettings.studyDates.some((date) => isToday(parseISO(date)));

    let newStreak = userSettings.currentStreak;
    const newStudyDates = [...userSettings.studyDates];

    if (!hadStudiedToday) {
      newStudyDates.push(todayStr);

      if (userSettings.lastStudyDate) {
        const lastStudyDate = parseISO(userSettings.lastStudyDate);
        const daysDiff = differenceInDays(now, lastStudyDate);

        if (daysDiff === 1) {
          newStreak += 1;
        } else if (daysDiff > 1) {
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }
    }

    const newSession: StudySession = {
      id: nanoid(),
      subject,
      duration,
      points,
      date: now.toISOString(),
    };

    let bonusPoints = 0;
    const streakMilestones = [3, 7, 14, 30];
    const newUnlockedMilestones = [...userSettings.unlockedStreakMilestones];

    if (!hadStudiedToday) {
      for (const milestone of streakMilestones) {
        if (newStreak >= milestone && !newUnlockedMilestones.includes(milestone)) {
          newUnlockedMilestones.push(milestone);
          bonusPoints += milestone === 3 ? 50 : milestone === 7 ? 150 : milestone === 14 ? 300 : 750;
          
          toast({
            title: `${milestone}-Day Streak Milestone!`,
            description: `Bonus ${bonusPoints} points earned!`,
          });
          
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 3000);
        }
      }
    }

    const totalPointsEarned = points + bonusPoints;

    setUserSettings({
      ...userSettings,
      totalPoints: userSettings.totalPoints + totalPointsEarned,
      currentStreak: newStreak,
      longestStreak: Math.max(userSettings.longestStreak, newStreak),
      lastStudyDate: todayStr,
      studyDates: newStudyDates,
      sessions: [...userSettings.sessions, newSession],
      unlockedStreakMilestones: newUnlockedMilestones,
    });

    setPointsAnimation(true);
    setTimeout(() => setPointsAnimation(false), 1000);

    toast({
      title: "Session Complete!",
      description: `You earned ${totalPointsEarned} points studying ${subject}!`,
    });
  };

  const handleRedeemReward = (rewardId: string) => {
    const reward = userSettings.rewards.find((r) => r.id === rewardId);
    if (!reward || reward.redeemed || userSettings.totalPoints < reward.cost) {
      return;
    }

    setUserSettings({
      ...userSettings,
      totalPoints: userSettings.totalPoints - reward.cost,
      rewards: userSettings.rewards.map((r) =>
        r.id === rewardId ? { ...r, redeemed: true, redeemedAt: new Date().toISOString() } : r
      ),
    });
  };

  const handleAddReward = (reward: Omit<Reward, "id" | "redeemed">) => {
    const newReward: Reward = {
      ...reward,
      id: nanoid(),
      redeemed: false,
    };

    setUserSettings({
      ...userSettings,
      rewards: [...userSettings.rewards, newReward],
    });
  };

  const handleAddSubject = (subject: Omit<Subject, "id">) => {
    const newSubject: Subject = {
      ...subject,
      id: nanoid(),
    };

    setUserSettings({
      ...userSettings,
      subjects: [...userSettings.subjects, newSubject],
    });
  };

  const handleRemoveSubject = (subjectId: string) => {
    const subject = userSettings.subjects.find((s) => s.id === subjectId);
    if (!subject?.isCustom) {
      toast({
        title: "Cannot Remove",
        description: "Default subjects cannot be removed",
        variant: "destructive",
      });
      return;
    }

    setUserSettings({
      ...userSettings,
      subjects: userSettings.subjects.filter((s) => s.id !== subjectId),
    });

    toast({
      title: "Subject Removed",
      description: `${subject.icon} ${subject.name} has been removed`,
    });
  };

  if (!userSettings.hasCompletedOnboarding) {
    return <OnboardingFlow onComplete={handleCompleteOnboarding} />;
  }

  return (
    <div className="min-h-screen">
      {showConfetti && <Confetti />}
      
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        <header className="text-center space-y-3 animate-fade-in-down">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text">
            Study Cloud
          </h1>
          <p className="text-xl text-white/80 font-light">
            Learn, Earn, Achieve - Your Personal Study Companion
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="space-y-6">
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <RankBadge currentStreak={userSettings.currentStreak} />
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <PointsWallet
                totalPoints={userSettings.totalPoints}
                currentStreak={userSettings.currentStreak}
                studyDates={userSettings.studyDates}
                longestStreak={userSettings.longestStreak}
                streakGoal={userSettings.streakGoal}
                pointsAnimation={pointsAnimation}
              />
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <StudyTimer
              subjects={userSettings.subjects}
              onSessionComplete={handleSessionComplete}
            />
          </div>

          <div className="space-y-6">
            <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <RewardsStore
                rewards={userSettings.rewards}
                totalPoints={userSettings.totalPoints}
                onRedeemReward={handleRedeemReward}
                onAddReward={handleAddReward}
              />
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <SubjectManager
                subjects={userSettings.subjects}
                onAddSubject={handleAddSubject}
                onRemoveSubject={handleRemoveSubject}
              />
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <StudyHistory sessions={userSettings.sessions} />
        </div>
      </div>
    </div>
  );
}
