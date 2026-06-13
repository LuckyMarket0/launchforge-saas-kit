import { DashboardHeader } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <DashboardHeader title="Settings" />
      <p className="-mt-4 text-zinc-400">Manage your profile and workspace preferences.</p>

      <Card className="border-zinc-800 bg-zinc-900/50">
        <CardHeader>
          <CardTitle className="text-white">Profile</CardTitle>
          <CardDescription>Update your public information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-zinc-300">
              Display name
            </label>
            <Input id="name" defaultValue="Demo User" />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-zinc-300">
              Email
            </label>
            <Input id="email" type="email" defaultValue="demo@launchforge.app" />
          </div>
          <Button>Save changes</Button>
        </CardContent>
      </Card>

      <Card className="border border-red-900/50 bg-red-950/20">
        <CardHeader>
          <CardTitle className="text-red-300">Danger zone</CardTitle>
          <CardDescription>Permanently delete your account and all data.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="secondary" className="border-red-800 text-red-300">
            Delete account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
