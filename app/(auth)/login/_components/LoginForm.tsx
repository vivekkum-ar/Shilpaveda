"use client";
import { GithubIcon, Loader, Send} from "lucide-react";
import { use, useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { email } from "zod/v4";
import { useRouter } from "next/navigation";

const LoginForm = () => {
    const router = useRouter();
    const [githubPending, startGithubTransition] = useTransition();
    const [emailPending, startEmailTransition] = useTransition();
    const [email, setEmail] = useState("");
    //This function will be called when the user clicks on the "Sign in with GitHub" button. It uses the better-auth client to initiate the social sign-in flow with GitHub as the provider. The callbackURL is set to "/" which means that after a successful sign-in, the user will be redirected to the home page. The fetchOptions include onSuccess and onError callbacks to handle the response from the authentication process and display appropriate toast notifications.
    async function signInWithGithub() {
   startGithubTransition(async () => {
    await authClient.signIn.social({
     provider: "github",
     callbackURL: "/",
     fetchOptions: {
       onSuccess: () => {
         toast.success("Singed in with Github, you will be redirected ... ");
       },
       onError: (error) => {
         toast.error("Internal Server Error");
       },
     },
   });
   });
 }

 //This function will be called when the user clicks on the "Continue with Email" button. It uses the better-auth client to send a verification OTP to the user's email address. The type is set to "sign-in" which indicates that this OTP is for signing in purposes. The fetchOptions include onSuccess and onError callbacks to handle the response from the authentication process and display appropriate toast notifications. On success, it also redirects the user to a "/verify-request" page where they can enter the OTP they received in their email.
function signInWithEmail() {
  startEmailTransition(async () => {
    try {
      await authClient.emailOtp.sendVerificationOtp({
        email: email,
        type: "sign-in",
        fetchOptions: {
          onSuccess: () => {
            toast.success("Email sent");
            router.push("/verify-request?email=" + email);
          },
          onError: (error) => {
            console.error(error);
            toast.error("Error sending email");
          },
        },
      });
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  });
}

  return (
     <Card>
      <CardHeader>
        <CardTitle className="text-xl">Welcome back !</CardTitle>
        <CardDescription>Login with your Github Email Account</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Button
          disabled={githubPending}
          onClick={signInWithGithub}
          variant={"outline"}
          className="w-full"
        >
          {githubPending ? (
            <>
              <Loader className="size-4 animate-spin" />
              <span>Loading ...</span>
            </>
          ) : (
            <>
              <GithubIcon className="size-4" />
              Sign in with GitHub
            </>
          )}
        </Button>
        <div
          className="relative text-center text-sm after:absolute
                    after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center
                    after:border-t after:border-border"
        >
          <span className="relative z-10 bg-card px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
        <div className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder="m@example.com" />
          </div>

          <Button onClick={signInWithEmail} disabled={emailPending}>
            {emailPending ? (
              <>
                <Loader  className="size-4 animate-spin" />
                <span>Loading ...</span>
              </>
            ) : (
                <>
                <Send className="size-4" />
                <span>
                    Continue with Email
                </span>
                </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
export default LoginForm