"use server";

import { cache } from "react";
import Event from "@/database/event.model";
import connectDB from "../mongodb";

export const getSimilarEventBySlug = cache(async (slug: string) => {
  try {
    await connectDB();
    const event = await Event.findOne({ slug }).select("_id tags").lean();

    if (!event || !event.tags) return [];

    return await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    })
      .limit(3)
      .lean();
  } catch (error) {
    console.error("Error fetching similar events:", error);
    return [];
  }
});
