import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authClient } from "@/lib/auth-client";
import {
  BadgeCheckIcon,
  BellIcon,
  BookOpen,
  CreditCardIcon,
  HomeIcon,
  LayoutDashboardIcon,
  LogOutIcon,
} from "lucide-react"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface iAppProps{
    name: string;
    email: string;
    image: string;
}

export function UserDropdown({ name, email, image }: iAppProps) {
    const router = useRouter();
    const { data: session } = authClient.useSession();
      const signOut = async () => {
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
    
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar>
            <AvatarImage src={image} alt={name} />
            <AvatarFallback>{name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <DropdownMenuLabel className="flex min-w-0 flex-col">
              <span className="text-foreground truncate text-sm font-medium">
                {name}
              </span>
              <span
                className="text-muted-foreground truncate text-xs font-normal">
                {email}
              </span>
            </DropdownMenuLabel>
          </DropdownMenuItem>
                   <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/">
            <HomeIcon className="opacity-60" size={16} aria-hidden/>
            <span className="text-foreground truncate text-sm font-medium">Home</span>
            </Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href="/course">
            <BookOpen className="opacity-60" size={16} aria-hidden/>
            <span className="text-foreground truncate text-sm font-medium">Courses</span>
            </Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href="/dashboard">
            <LayoutDashboardIcon className="opacity-60" size={16} aria-hidden/>
            <span className="text-foreground truncate text-sm font-medium">Dashboard</span> 
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={signOut}>
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
