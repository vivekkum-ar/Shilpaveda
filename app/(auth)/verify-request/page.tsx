"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { authClient } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

const VerifyRequest = () => {
    const [otp, setOtp] = useState("");
    const [isVerifying, setIsVerifying] = useTransition();
    const router = useRouter();
    const params = useSearchParams();
    const email = params.get("email") || "";
    function verifyOTP() {
        setIsVerifying(async () => {
            await authClient.signIn.emailOtp({
                email: email,
                otp: otp,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("OTP verified, you will be redirected ...");
                        router.push("/");
                    },
                    onError: (error) => {
                        console.error(error);
                        toast.error("Invalid OTP");
                    }
                    },
            })
        });
    }
  return (
    <Card className="w-full mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Please check your email</CardTitle>
        <CardDescription>
          We have sent a verification email code to {email}. Please
          open the email and paste the code below.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-2">
            <InputOTP value={otp} onChange={(value) => setOtp(value)} maxLength={6} className="gap-2">
<InputOTPGroup>
<InputOTPSlot index={0} />
<InputOTPSlot index={1} />
<InputOTPSlot index={2} />
</InputOTPGroup>
<InputOTPGroup>
<InputOTPSlot index={3} />
<InputOTPSlot index={4} />
<InputOTPSlot index={5} />
</InputOTPGroup>
</InputOTP>
 <p className="text-sm text-muted-foreground">
Enter the 6-digit code sent to your email
</p>
        </div>
        <Button onClick={verifyOTP} disabled={isVerifying || otp.length !== 6} className="w-full">
            {isVerifying ? <>
              <Loader2 className="animate-spin size-4"></Loader2>
              <span>Verifying...</span>
            </> : "Verify Account"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default VerifyRequest;
