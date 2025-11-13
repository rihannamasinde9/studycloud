import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IconRenderer } from "@/components/IconRenderer";
import { useToast } from "@/hooks/use-toast";
import { type Subject, SUBJECT_ICON_OPTIONS } from "@shared/schema";
import { BookOpen, Plus, X } from "lucide-react";

interface SubjectManagerProps {
  subjects: Subject[];
  onAddSubject: (subject: Omit<Subject, "id">) => void;
  onRemoveSubject: (subjectId: string) => void;
}

export function SubjectManager({ subjects, onAddSubject, onRemoveSubject }: SubjectManagerProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [subjectName, setSubjectName] = useState("");
  const [subjectIcon, setSubjectIcon] = useState("BookOpen");
  const { toast } = useToast();

  const handleAddSubject = () => {
    if (!subjectName.trim()) {
      toast({
        title: "Invalid Input",
        description: "Please enter a subject name",
        variant: "destructive",
      });
      return;
    }

    if (subjects.some((s) => s.name.toLowerCase() === subjectName.trim().toLowerCase())) {
      toast({
        title: "Subject Already Exists",
        description: "This subject is already in your list",
        variant: "destructive",
      });
      return;
    }

    onAddSubject({
      name: subjectName.trim(),
      icon: subjectIcon,
      isCustom: true,
    });

    setSubjectName("");
    setSubjectIcon("BookOpen");
    setShowAddModal(false);

    toast({
      title: "Subject Added!",
      description: `${subjectName} has been added to your subjects`,
    });
  };

  return (
    <>
      <Card className="glass-card p-6 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <BookOpen className="gradient-text" />
          <span className="gradient-text">My Subjects</span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              data-testid={`subject-chip-${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="glass-card px-4 py-2 rounded-full flex items-center gap-2 hover-elevate transition-all group"
            >
              <IconRenderer iconName={subject.icon} size={20} className="text-white" />
              <span className="text-white font-medium">{subject.name}</span>
              {subject.isCustom && (
                <button
                  data-testid={`button-remove-subject-${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onRemoveSubject(subject.id)}
                  className="ml-1 text-white/50 hover:text-destructive transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          ))}
        </div>

        <Button
          data-testid="button-add-subject"
          onClick={() => setShowAddModal(true)}
          className="w-full border-2 border-dashed border-white/30 bg-white/5 text-white hover-elevate active-elevate-2"
        >
          <Plus className="mr-2" />
          Add Subject
        </Button>
      </Card>

      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="glass-card border-white/20 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text">
              Add Subject
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="subject-name" className="text-white font-medium mb-2 block">
                Subject Name
              </Label>
              <Input
                id="subject-name"
                data-testid="input-subject-name"
                placeholder="e.g., Physics"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddSubject()}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div>
              <Label htmlFor="subject-icon" className="text-white font-medium mb-2 block">
                Choose an Icon
              </Label>
              <Select value={subjectIcon} onValueChange={setSubjectIcon}>
                <SelectTrigger
                  id="subject-icon"
                  data-testid="select-subject-icon"
                  className="bg-white/10 border-white/20 text-white"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card/95 backdrop-blur-lg border-white/20">
                  {SUBJECT_ICON_OPTIONS.map((icon) => (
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

            <Button
              data-testid="button-save-subject"
              onClick={handleAddSubject}
              className="w-full bg-gradient-to-r from-primary to-secondary hover-elevate active-elevate-2"
            >
              Save Subject
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
