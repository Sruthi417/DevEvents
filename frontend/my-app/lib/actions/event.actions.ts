"use server";

import { cache } from "react";
import Event from "@/database/event.model";
import connectDB from "../mongodb";

export const getSimilarEventBySlug = cache(async (slug: string) => {
  "use cache";
  try {
    await connectDB();
    const event = await Event.findOne({ slug }).select("_id tags").lean();

    if (!event || !event.tags) return [];

    const rawSimilar = await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    })
      .limit(3)
      .lean();

    return JSON.parse(JSON.stringify(rawSimilar));
  } catch (error) {
    console.error("Error fetching similar events:", error);
    return [];
  }
});
