
import ExploreBtn from "./components/ExploreBtn";
import EventCard from "./components/EventCard";
import Event, { IEvent } from "@/database/event.model";
import connectDB from "@/lib/mongodb";

async function getEvents() {
  "use cache";
  try {
    await connectDB();
    const rawEvents = await Event.find().sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(rawEvents)) as unknown as IEvent[];
  } catch (error) {
    console.error("Failed to load events from database:", error);
    return [];
  }
}

const Page = async() => {
  const events = await getEvents();

  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can't Miss{" "}
      </h1>
      <p className="text-center mt-5 ">
        Hackathons, Meetups, and Conferences, All in One Place
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {events && events.length >0 && events.map((event:IEvent) => (
            <li className="list-none" key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
