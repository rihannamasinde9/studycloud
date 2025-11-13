import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type StudySession } from "@shared/schema";
import { format, parseISO } from "date-fns";
import { History, BookOpen, Calendar } from "lucide-react";

interface StudyHistoryProps {
  sessions: StudySession[];
}

export function StudyHistory({ sessions }: StudyHistoryProps) {
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalStudyTime = sessions.reduce((sum, session) => sum + session.duration, 0);
  const totalSessions = sessions.length;
  const averageSessionLength = totalSessions > 0 ? Math.round(totalStudyTime / totalSessions) : 0;

  return (
    <Card className="glass-card p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white flex items-center gap-2">
        <History className="gradient-text" />
        <span className="gradient-text">Study History</span>
      </h2>

      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-3 rounded-xl text-center">
          <div className="text-2xl font-bold text-white" data-testid="text-total-sessions">
            {totalSessions}
          </div>
          <div className="text-xs text-white/60">Total Sessions</div>
        </div>
        <div className="glass-card p-3 rounded-xl text-center">
          <div className="text-2xl font-bold text-white" data-testid="text-total-study-time">
            {totalStudyTime}
          </div>
          <div className="text-xs text-white/60">Minutes Studied</div>
        </div>
        <div className="glass-card p-3 rounded-xl text-center">
          <div className="text-2xl font-bold text-white" data-testid="text-average-session">
            {averageSessionLength}
          </div>
          <div className="text-xs text-white/60">Avg. Session</div>
        </div>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
        {sortedSessions.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <div className="flex justify-center">
              <BookOpen className="w-16 h-16 text-white/40" />
            </div>
            <p className="text-white/60">No study sessions yet</p>
            <p className="text-white/40 text-sm">Start your first study session to see your history!</p>
          </div>
        ) : (
          sortedSessions.map((session) => (
            <div
              key={session.id}
              data-testid={`history-item-${session.id}`}
              className="glass-card p-4 rounded-xl flex items-center justify-between hover-elevate transition-all"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-white">{session.subject}</span>
                  <Badge className="bg-primary/50 text-white border-0 text-xs">
                    {session.duration} min
                  </Badge>
                </div>
                <div className="text-sm text-white/60 flex items-center gap-1">
                  <Calendar size={14} />
                  {format(parseISO(session.date), "MMM d, yyyy 'at' h:mm a")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-warning font-bold text-lg">
                  +{session.points}
                </div>
                <div className="text-white/60 text-xs">points</div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
