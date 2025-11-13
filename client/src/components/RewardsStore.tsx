import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IconRenderer } from "@/components/IconRenderer";
import { useToast } from "@/hooks/use-toast";
import { type Reward, REWARD_ICON_OPTIONS } from "@shared/schema";
import { Gift, Plus } from "lucide-react";

interface RewardsStoreProps {
  rewards: Reward[];
  totalPoints: number;
  onRedeemReward: (rewardId: string) => void;
  onAddReward: (reward: Omit<Reward, "id" | "redeemed">) => void;
}

export function RewardsStore({
  rewards,
  totalPoints,
  onRedeemReward,
  onAddReward,
}: RewardsStoreProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [rewardName, setRewardName] = useState("");
  const [rewardIcon, setRewardIcon] = useState("Gamepad2");
  const [rewardCost, setRewardCost] = useState(50);
  const [rewardDuration, setRewardDuration] = useState(10);
  const { toast } = useToast();

  const handleAddReward = () => {
    if (!rewardName.trim()) {
      toast({
        title: "Invalid Input",
        description: "Please enter a reward name",
        variant: "destructive",
      });
      return;
    }

    onAddReward({
      name: rewardName.trim(),
      icon: rewardIcon,
      cost: rewardCost,
      duration: rewardDuration,
      isCustom: true,
    });

    setRewardName("");
    setRewardIcon("Gamepad2");
    setRewardCost(50);
    setRewardDuration(10);
    setShowAddModal(false);

    toast({
      title: "Reward Added!",
      description: `${rewardName} has been added to your rewards store`,
    });
  };

  const handleRedeem = (reward: Reward) => {
    if (reward.redeemed) {
      toast({
        title: "Already Redeemed",
        description: "You've already redeemed this reward",
        variant: "destructive",
      });
      return;
    }

    if (totalPoints < reward.cost) {
      toast({
        title: "Insufficient Points",
        description: `You need ${reward.cost - totalPoints} more points to redeem this reward`,
        variant: "destructive",
      });
      return;
    }

    onRedeemReward(reward.id);
    toast({
      title: "Reward Redeemed!",
      description: `Enjoy your ${reward.name}! You have ${reward.duration} minutes.`,
    });
  };

  return (
    <>
      <Card className="glass-card p-6 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Gift className="gradient-text" />
          <span className="gradient-text">Rewards Store</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-2">
          {rewards.map((reward) => (
            <button
              key={reward.id}
              data-testid={`button-reward-${reward.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => handleRedeem(reward)}
              disabled={reward.redeemed || totalPoints < reward.cost}
              className={`glass-card p-4 rounded-xl text-center transition-all hover-elevate active-elevate-2 relative ${
                reward.redeemed
                  ? "opacity-50 cursor-not-allowed"
                  : totalPoints < reward.cost
                  ? "opacity-70"
                  : ""
              }`}
            >
              {reward.isCustom && (
                <span className="absolute top-2 right-2 text-xs bg-accent px-2 py-0.5 rounded-full text-white">
                  Custom
                </span>
              )}
              {reward.redeemed && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
                  <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                    <Check size={32} className="text-white" />
                  </div>
                </div>
              )}
              <div className="mb-2 flex justify-center">
                <IconRenderer iconName={reward.icon} size={40} className="text-white" />
              </div>
              <div className="font-bold text-white text-sm mb-1">{reward.name}</div>
              <div className="text-warning font-medium text-sm">
                {reward.cost} pts
              </div>
              <div className="text-white/60 text-xs mt-1">
                {reward.duration} min
              </div>
            </button>
          ))}
        </div>

        <Button
          data-testid="button-add-custom-reward"
          onClick={() => setShowAddModal(true)}
          className="w-full bg-gradient-to-r from-success to-blue-500 hover-elevate active-elevate-2"
        >
          <Plus className="mr-2" />
          Add Custom Reward
        </Button>
      </Card>

      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="glass-card border-white/20 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text">
              Add Custom Reward
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="reward-name" className="text-white font-medium mb-2 block">
                Reward Name
              </Label>
              <Input
                id="reward-name"
                data-testid="input-reward-name"
                placeholder="e.g., Watch Netflix Episode"
                value={rewardName}
                onChange={(e) => setRewardName(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div>
              <Label htmlFor="reward-icon" className="text-white font-medium mb-2 block">
                Choose an Icon
              </Label>
              <Select value={rewardIcon} onValueChange={setRewardIcon}>
                <SelectTrigger
                  id="reward-icon"
                  data-testid="select-reward-icon"
                  className="bg-white/10 border-white/20 text-white"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card/95 backdrop-blur-lg border-white/20">
                  {REWARD_ICON_OPTIONS.map((icon) => (
                    <SelectItem
                      key={icon.value}
                      value={icon.value}
                      className="text-white hover:bg-white/10"
                    >
                      <div className="flex items-center gap-2">
                        <IconRenderer iconName={icon.value} size={16} />
                        {icon.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="reward-cost" className="text-white font-medium mb-2 block">
                Point Cost
              </Label>
              <Input
                id="reward-cost"
                data-testid="input-reward-cost"
                type="number"
                min={10}
                max={500}
                value={rewardCost}
                onChange={(e) => setRewardCost(parseInt(e.target.value))}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>

            <div>
              <Label htmlFor="reward-duration" className="text-white font-medium mb-2 block">
                Duration (minutes)
              </Label>
              <Input
                id="reward-duration"
                data-testid="input-reward-duration"
                type="number"
                min={1}
                max={60}
                value={rewardDuration}
                onChange={(e) => setRewardDuration(parseInt(e.target.value))}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>

            <Button
              data-testid="button-save-reward"
              onClick={handleAddReward}
              className="w-full bg-gradient-to-r from-primary to-secondary hover-elevate active-elevate-2"
            >
              Save Reward
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
