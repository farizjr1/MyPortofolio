import { useState } from "react";
import { Link } from "wouter";
import { useResetPassword } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ResetPassword() {
  const { toast } = useToast();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const token = new URLSearchParams(window.location.search).get("token");

  const mutation = useResetPassword({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        setErrorMessage(null);
        toast({ title: "Password reset successful", description: "You can now log in with your new password." });
      },
      onError: (error) => {
        const message =
          (error.data as { message?: string } | undefined)?.message ||
          "The reset link may be invalid or expired.";
        setErrorMessage(message);
        toast({
          variant: "destructive",
          title: "Reset failed",
          description: message,
        });
      },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (password.length < 6) {
      toast({
        variant: "destructive",
        title: "Validation error",
        description: "Password must be at least 6 characters long",
      });
      return;
    }
    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Validation error",
        description: "Passwords do not match",
      });
      return;
    }
    setErrorMessage(null);
    mutation.mutate({ data: { token, password } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative bg-background">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(253,230,138,0.05)_0%,rgba(0,0,0,0)_50%)] pointer-events-none"></div>

      <div className="w-full max-w-md z-10">
        <Link href="/flutceadmin" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
        </Link>

        <Card className="border-border/50 bg-card/60 backdrop-blur-xl shadow-2xl">
          <CardHeader className="space-y-2 text-center pb-6">
            <CardTitle className="text-3xl font-bold tracking-tight">Reset Password</CardTitle>
            <CardDescription className="text-muted-foreground">
              Enter a new password for your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!token ? (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <XCircle className="h-12 w-12 text-destructive mb-4" />
                <p className="text-foreground font-medium mb-2">Invalid reset link</p>
                <p className="text-sm text-muted-foreground">
                  This link is missing its reset token. Please request a new one.
                </p>
              </div>
            ) : submitted ? (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <CheckCircle2 className="h-12 w-12 text-primary mb-4" />
                <p className="text-foreground font-medium mb-2">Password reset successfully!</p>
                <p className="text-sm text-muted-foreground">You can now log in with your new password.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20 text-destructive text-sm">
                    {errorMessage}
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="password">New Password</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background/50"
                    disabled={mutation.isPending}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    required
                    placeholder="Repeat your new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="bg-background/50"
                    disabled={mutation.isPending}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full mt-6"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Resetting password...
                    </>
                  ) : (
                    "Reset Password"
                  )}
                </Button>
              </form>
            )}
          </CardContent>
          <CardFooter className="flex flex-col border-t border-border/50 p-6">
            {submitted ? (
              <Button asChild className="w-full">
                <Link href="/flutceadmin">Go to Login</Link>
              </Button>
            ) : (
              <div className="text-sm text-center text-muted-foreground">
                Need a new reset link?{" "}
                <Link href="/forgot-password" className="text-primary hover:underline font-medium">
                  Request one
                </Link>
              </div>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
