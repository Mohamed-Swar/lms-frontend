import { FileQuestion, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { QuizCard } from "@/components/common/quiz-card";
import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { quiz } from "@/data/mock";

type BuilderQuestion = {
  id: string;
  prompt: string;
  options: string[];
};

function QuizManagementPage() {
  const [questions, setQuestions] = useState<BuilderQuestion[]>([
    { id: "builder-1", prompt: "What problem does this lesson solve?", options: ["Option A", "Option B", "Option C", "Option D"] },
  ]);

  const addQuestion = () => {
    setQuestions((items) => [
      ...items,
      { id: crypto.randomUUID(), prompt: "", options: ["", "", "", ""] },
    ]);
  };

  const removeQuestion = (id: string) => {
    setQuestions((items) => items.filter((item) => item.id !== id));
  };

  const updatePrompt = (id: string, prompt: string) => {
    setQuestions((items) => items.map((item) => (item.id === id ? { ...item, prompt } : item)));
  };

  const updateOption = (id: string, index: number, option: string) => {
    setQuestions((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, options: item.options.map((current, optionIndex) => (optionIndex === index ? option : current)) }
          : item,
      ),
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Quiz studio"
        description="Build assessment flows with dynamic questions, answer management, timers, passing scores, and student-facing results."
        action={
          <Button onClick={() => toast.success("Quiz saved")}>
            <Save className="h-4 w-4" />
            Save quiz
          </Button>
        }
      />

      <Tabs defaultValue="builder">
        <TabsList>
          <TabsTrigger value="builder">Builder</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>
        <TabsContent value="builder">
          <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {questions.map((question, questionIndex) => (
                <Card key={question.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle className="flex items-center gap-2">
                        <FileQuestion className="h-5 w-5 text-primary" />
                        Question {questionIndex + 1}
                      </CardTitle>
                      <Button variant="outline" size="icon" aria-label="Remove question" onClick={() => removeQuestion(question.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor={`prompt-${question.id}`}>Prompt</Label>
                      <Textarea
                        id={`prompt-${question.id}`}
                        value={question.prompt}
                        onChange={(event) => updatePrompt(question.id, event.target.value)}
                        placeholder="Write the assessment prompt..."
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) => (
                        <div key={`${question.id}-${optionIndex}`} className="space-y-2">
                          <Label htmlFor={`${question.id}-option-${optionIndex}`}>Answer {optionIndex + 1}</Label>
                          <Input
                            id={`${question.id}-option-${optionIndex}`}
                            value={option}
                            onChange={(event) => updateOption(question.id, optionIndex, event.target.value)}
                            placeholder={`Option ${optionIndex + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button variant="outline" onClick={addQuestion}>
                <Plus className="h-4 w-4" />
                Add question
              </Button>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Builder summary</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 text-sm">
                <div className="rounded-lg bg-muted p-4">
                  <p className="text-muted-foreground">Questions</p>
                  <p className="text-2xl font-bold">{questions.length}</p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <p className="text-muted-foreground">Answer choices</p>
                  <p className="text-2xl font-bold">{questions.reduce((total, item) => total + item.options.length, 0)}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="settings">
          <div className="grid gap-5 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Quiz settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="quiz-title">Quiz title</Label>
                  <Input id="quiz-title" defaultValue="Authentication and API Integration" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time-limit">Time limit minutes</Label>
                  <Input id="time-limit" type="number" defaultValue={12} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passing-score">Passing score</Label>
                  <Input id="passing-score" type="range" min={50} max={100} defaultValue={75} />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Answer management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>Correct answers can be persisted by sending the builder payload to your ASP.NET quiz endpoint.</p>
                <p>Student submissions should post selected option indexes and receive scored result details.</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="preview">
          <div className="max-w-md">
            <QuizCard quiz={quiz} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default QuizManagementPage;
