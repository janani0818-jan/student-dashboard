// app/page.tsx
import { getCourses } from "@/lib/supabase/queries";
import { generateActivityData } from "@/lib/activityData";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const revalidate = 60;

export default async function HomePage() {
  const [courses, activityData] = await Promise.all([
    getCourses(),
    Promise.resolve(generateActivityData()),
  ]);

  return (
    <DashboardShell
      courses={courses}
      activityData={activityData}
      stats={{
        streak: 14,
        coursesCompleted: 3,
        totalHours: 127,
        weeklyGoal: 75,
      }}
    />
  );
}
