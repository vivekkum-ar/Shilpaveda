import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courseSchema, CourseSchemaType } from "@/lib/zodSchemas";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Form, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const CourseCreationPage = () => {
  // 1. Define your form.
  const form = useForm<CourseSchemaType>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: "",
      description: "",
      fileKey: "",
      price: 0,
      duration: 0,
      level: "Beginner",
      category: "",
      status: "Draft",
      slug: "",
      smallDescription: "",
    },
  });

    function onSubmit(data: CourseSchemaType) {
    // Do something with the form values.
    console.log(data)
  }
  return (
    <>
      <div className="flex items-center gap-4">
        <Link
          href="/admin/courses"
          className={buttonVariants({ variant: "outline", size: "icon" })}
        >
          <ArrowLeft className="size-4" />
        </Link>
        <h1 className="text-2xl font-bold">Create Course</h1>
        <Card>
          <CardHeader>
            <CardTitle>Create Course</CardTitle>
            <CardDescription>
              Provide details for the new course.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
                {/* Form fields go here */}
                <form action="" className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
                  
                </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default CourseCreationPage;
