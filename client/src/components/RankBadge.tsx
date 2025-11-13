import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { IconRenderer } from "@/components/IconRenderer";
import { RANKS, getCurrentRank, getNextRank, getRankProgress, type Rank } from "@shared/schema";
import { ChevronRight, Flame, Lock, Trophy, Check } from "lucide-react";

interface RankBadgeProps {
  currentStreak: number;
}

export function RankBadge({ currentStreak }: RankBadgeProps) {
  const [showRankModal, setShowRankModal] = useState(false);
  const currentRank = getCurrentRank(currentStreak);
  const nextRank = getNextRank(currentRank);
  const progress = getRankProgress(currentStreak, currentRank, nextRank);

  return (
    <>
      <div
        data-testid="button-rank-badge"
        onClick={() => setShowRankModal(true)}
        className="cursor-pointer hover-elevate active-elevate-2 rounded-xl transition-all"
      >
        <div className="flex items-center gap-4 p-4 glass-card rounded-xl">
          <div
            className={`w-16 h-16 rounded-full bg-gradient-to-br ${currentRank.color} flex items-center justify-center shadow-lg`}
          >
            <IconRenderer iconName={currentRank.icon} size={32} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-white" data-testid="text-current-rank">
              {currentRank.name}
            </h3>
            <p className="text-sm text-white/70" data-testid="text-rank-description">
              {currentRank.description}
            </p>
            {nextRank && (
              <>
                <Progress value={progress} className="mt-2 h-2" data-testid="progress-next-rank" />
                <p className="text-xs text-white/60 mt-1">
                  {nextRank.daysRequired - currentStreak} days until {nextRank.name}
                </p>
              </>
            )}
            {!nextRank && (
              <p className="text-xs text-warning font-medium mt-1 flex items-center gap-1">
                <Trophy size={14} />
                Maximum rank achieved!
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10"
            data-testid="button-view-ranks"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>

      <Dialog open={showRankModal} onOpenChange={setShowRankModal}>
        <DialogContent className="glass-card border-white/20 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text flex items-center gap-2">
              <Trophy />
              Achievement Ranks
            </DialogTitle>
            <p className="text-white/70">
              Build your streak to unlock higher ranks
            </p>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {RANKS.map((rank) => {
              const isUnlocked = currentStreak >= rank.daysRequired;
              const isCurrent = rank.name === currentRank.name;

              return (
                <Card
                  key={rank.name}
                  data-testid={`card-rank-${rank.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`glass-card p-4 transition-all ${
                    isCurrent ? "ring-2 ring-white shadow-xl" : ""
                  } ${!isUnlocked ? "opacity-50" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${rank.color} flex items-center justify-center shadow-lg relative`}
                    >
                      <IconRenderer iconName={rank.icon} size={28} className="text-white" />
                      {isUnlocked && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                          <Check size={12} className="text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-white">{rank.name}</h4>
                        {isCurrent && (
                          <span className="text-xs bg-primary/50 px-2 py-0.5 rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-white/70">{rank.description}</p>
                      <p className="text-xs text-white/50 mt-1 flex items-center gap-1">
                        <Flame size={12} />
                        {rank.daysRequired} day{rank.daysRequired !== 1 ? "s" : ""} streak required
                      </p>
                    </div>
                    {!isUnlocked && (
                      <div className="text-white/40">
                        <Lock size={20} />
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 p-4 glass-card rounded-xl border border-white/20">
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <IconRenderer iconName={currentRank.icon} size={48} className="text-white" />
              </div>
              <h3 className="font-bold text-xl text-white">Your Current Rank</h3>
              <p className="text-white/70">{currentRank.name}</p>
              <div className="flex items-center justify-center gap-2 text-warning">
                <Flame />
                <span className="font-bold text-lg">{currentStreak} day streak</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
