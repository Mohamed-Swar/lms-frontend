import { Camera, CreditCard, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import { toast } from "sonner";
import { CourseCard } from "@/components/common/course-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { courses } from "@/data/mock";
import { useAuthStore } from "@/store/auth-store";

function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="h-36 bg-gradient-to-r from-primary via-secondary to-accent" />
        <CardContent className="-mt-12 flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="relative">
              <Avatar className="h-24 w-24 border-4 border-background">
                <AvatarImage src={user?.avatarUrl} alt={user?.name ?? "User"} />
                <AvatarFallback>{user?.name.slice(0, 2).toUpperCase() ?? "LM"}</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-label="Upload avatar">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="pb-2">
              <h1 className="text-2xl font-bold">{user?.name}</h1>
              <p className="text-sm text-muted-foreground">{user?.headline}</p>
            </div>
          </div>
          <Button onClick={() => toast.success("Profile saved")}>Save profile</Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="account">
        <TabsList className="grid w-full max-w-xl grid-cols-3">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><UserRound className="h-5 w-5 text-primary" /> Personal info</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="profile-name">Name</Label>
                  <Input id="profile-name" defaultValue={user?.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email</Label>
                  <Input id="profile-email" defaultValue={user?.email} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="headline">Headline</Label>
                  <Input id="headline" defaultValue={user?.headline} />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Email course reminders", "Weekly progress report", "Instructor replies", "Payment receipts"].map((item) => (
                  <div key={item} className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
                    <span className="text-sm font-medium">{item}</span>
                    <Switch defaultChecked />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="security">
          <div className="grid gap-5 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><LockKeyhole className="h-5 w-5 text-primary" /> Change password</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input type="password" placeholder="Current password" />
                <Input type="password" placeholder="New password" />
                <Input type="password" placeholder="Confirm new password" />
                <Button>Update password</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-accent" /> Security status</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm">
                <div className="flex items-center gap-3 rounded-lg bg-muted p-3"><Mail className="h-4 w-4 text-primary" /> Email verified</div>
                <div className="flex items-center gap-3 rounded-lg bg-muted p-3"><LockKeyhole className="h-4 w-4 text-accent" /> JWT session active</div>
                <div className="flex items-center gap-3 rounded-lg bg-muted p-3"><CreditCard className="h-4 w-4 text-secondary" /> Payment method ready</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="history">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} showProgress />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ProfilePage;
