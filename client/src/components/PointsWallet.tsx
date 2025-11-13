import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, startOfWeek, endOfWeek } from "date-fns";
import { Wallet, Flame, Calendar, Trophy, ChevronLeft, ChevronRight, Check, Gem, Crown } from "lucide-react";

interface PointsWalletProps {
  totalPoints: number;
  currentStreak: number;
  studyDates: string[];
  longestStreak: number;
  streakGoal: number;
  pointsAnimation?: boolean;
}

export function PointsWallet({
  totalPoints,
  currentStreak,
  studyDates,
  longestStreak,
  streakGoal,
  pointsAnimation = false,
}: PointsWalletProps) {
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const streakMilestones = [
    { days: 3, icon: Flame, points: 50 },
    { days: 7, icon: Gem, points: 150 },
    { days: 14, icon: Trophy, points: 300 },
    { days: 30, icon: Crown, points: 750 },
  ];

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const hasStudiedOn = (date: Date) => {
    return studyDates.some((studyDate) =>
      isSameDay(parseISO(studyDate), date)
    );
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <>
      <Card className="glass-card p-6 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Wallet className="gradient-text" />
          <span className="gradient-text">Points Wallet</span>
        </h2>

        <div className="text-center space-y-2">
          <div
            className={`text-6xl font-bold bg-gradient-to-r from-warning to-accent bg-clip-text text-transparent ${
              pointsAnimation ? "animate-earn-points" : ""
            }`}
            data-testid="text-total-points"
          >
            {totalPoints}
          </div>
          <p className="text-white/70 font-medium">Points Earned</p>
        </div>

        <div
          onClick={() => setShowCalendar(true)}
          data-testid="button-streak-container"
          className="text-center space-y-3 cursor-pointer hover-elevate active-elevate-2 rounded-xl p-4 transition-all"
        >
          <p className="text-white/70 font-medium">Current Streak</p>
          <div className="flex items-center justify-center gap-2">
            <Flame className="w-10 h-10 text-warning" />
            <span className="text-4xl font-bold text-white" data-testid="text-current-streak">
              {currentStreak}
            </span>
            <span className="text-2xl text-white/70">days</span>
          </div>
          <p className="text-xs text-white/50 flex items-center justify-center gap-1">
            <Calendar size={14} />
            Click to view calendar
          </p>
          {currentStreak >= streakGoal && (
            <Badge className="bg-success text-white border-0">
              <Trophy size={14} className="mr-1" />
              Goal Achieved!
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card p-3 rounded-xl text-center">
            <div className="text-2xl font-bold text-white" data-testid="text-longest-streak">
              {longestStreak}
            </div>
            <div className="text-xs text-white/60">Longest Streak</div>
          </div>
          <div className="glass-card p-3 rounded-xl text-center">
            <div className="text-2xl font-bold text-white" data-testid="text-streak-goal">
              {streakGoal}
            </div>
            <div className="text-xs text-white/60">Streak Goal</div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-white/70 text-sm font-medium">Streak Milestones</p>
          <div className="grid grid-cols-4 gap-2">
            {streakMilestones.map((milestone) => {
              const IconComponent = milestone.icon;
              return (
                <div
                  key={milestone.days}
                  data-testid={`milestone-${milestone.days}-days`}
                  className={`glass-card p-2 rounded-lg text-center transition-all ${
                    currentStreak >= milestone.days
                      ? "bg-gradient-to-br from-success to-blue-500 ring-2 ring-success/50 animate-pulse-slow"
                      : "opacity-50"
                  }`}
                >
                  <div className="flex justify-center">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-xs text-white font-medium">{milestone.days} Days</div>
                  <div className="text-xs text-warning">+{milestone.points} pts</div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <Dialog open={showCalendar} onOpenChange={setShowCalendar}>
        <DialogContent className="glass-card border-white/20 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text flex items-center gap-2">
              <Calendar />
              Study Streak Calendar
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-previous-month"
                onClick={previousMonth}
                className="text-white hover:bg-white/10"
              >
                <ChevronLeft />
              </Button>
              <h3 className="text-xl font-bold text-white">
                {format(currentMonth, "MMMM yyyy")}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-next-month"
                onClick={nextMonth}
                className="text-white hover:bg-white/10"
              >
                <ChevronRight />
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center text-xs font-medium text-white/60 py-2">
                  {day}
                </div>
              ))}
              {calendarDays.map((day) => {
                const hasStudied = hasStudiedOn(day);
                const isToday = isSameDay(day, new Date());
                const isCurrentMonth = day.getMonth() === currentMonth.getMonth();

                return (
                  <div
                    key={day.toISOString()}
                    data-testid={`calendar-day-${format(day, "yyyy-MM-dd")}`}
                    className={`aspect-square flex items-center justify-center rounded-lg text-sm relative ${
                      !isCurrentMonth
                        ? "text-white/20"
                        : hasStudied
                        ? "bg-gradient-to-br from-success to-blue-500 text-white font-bold ring-2 ring-success/50"
                        : "bg-white/5 text-white/70"
                    } ${isToday ? "ring-2 ring-white" : ""}`}
                  >
                    {format(day, "d")}
                    {hasStudied && (
                      <div className="absolute top-0.5 right-0.5">
                        <Check size={12} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-6 pt-4 border-t border-white/20">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gradient-to-br from-success to-blue-500"></div>
                <span className="text-sm text-white/70">Studied</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-white/5"></div>
                <span className="text-sm text-white/70">Not Studied</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
