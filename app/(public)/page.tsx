import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {

  interface Feature{
    title: string;
    description: string;
    icon: string;
  }

  const features: Feature[] = [
    {
      title: "Personalized Learning Paths",
      description:
        "Tailor your learning experience with customized courses and content based on your interests and goals.",
      icon:"📚"
    },
    {
      title: "Interactive Content",
      description:
        "Engage with interactive lessons, quizzes, and multimedia resources to enhance your understanding.",
      icon:"🎥"
    },
    {
      title: "Community Support",
      description:
        "Join a vibrant community of learners and educators to share knowledge, ask questions, and collaborate.",
      icon:"🤝"
    },
    {
      title: "Progress Tracking",
      description:
        "Monitor your learning journey with detailed progress tracking and performance analytics.",
      icon:"📈"
    },
  ];
  return (
    <>
      <section className="relative py-20">
        <div className="flex flex-col items-center text-center space-y-8">
          <Badge variant={"outline"}>The Future of Online Education</Badge>
        <h1 className="text-4xl md:text-6xl tracking-tight font-bold">Enhance your learning experience</h1>
        <p className="max-w-175 text-muted-foreground">Discover a new way to learn and grow with our innovative online platform. </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/courses" className={buttonVariants({ variant: "default", size: "lg" })}>
            Explore Courses
          </Link>
          <Link href="/courses" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Sign in
          </Link>
        </div>
        </div>
      </section>
      <section className="mb-32 grid grid-cols-1 lg:grid-cols-4 gap-6 md:grid-cols-2 items-center py-20">
        {features.map((feature,index) => (
          <Card key={feature.title} className="hover:shadow-lg transition-shadow">
            <CardHeader>
            <div className="text-4xl mb-4">{feature.icon}</div>
            <CardTitle className="text-xl font-semibold mb-2">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className=""><p className="text-muted-foreground">
              {feature.description}
              </p>
              </CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
