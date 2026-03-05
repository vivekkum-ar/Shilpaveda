"use client"

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


export const useSignOut = () => {
    const router = useRouter();
const handleSignOut = async function signout() {
        await authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              router.push("/"); // redirect to login page
              toast.success("Successfully signed out");
            },
            onError: () => {
                toast.error("Failed to sign out");
                router.push("/"); // redirect to login page
            },
          },
        });
      };
return handleSignOut;
    }