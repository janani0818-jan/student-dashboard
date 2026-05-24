// lib/activityData.ts
import type { ActivityDay } from "@/types";

export function generateActivityData(): ActivityDay[] {
  const data: ActivityDay[] = [];
  const now = new Date();

  for (let i = 119; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);

    const rand = Math.random();
    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;

    if (rand > 0.45) {
      count = Math.floor(Math.random() * 12) + 1;
      if (count >= 10) level = 4;
      else if (count >= 7) level = 3;
      else if (count >= 4) level = 2;
      else level = 1;
    }

    data.push({
      date: date.toISOString().split("T")[0],
      count,
      level,
    });
  }

  return data;
}
