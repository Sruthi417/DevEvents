export interface Event {
  id: string;
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    id: "1",
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "June 15-16, 2026",
    time: "9:00 AM - 6:00 PM",
  },
  {
    id: "2",
    title: "NextJS Conf 2026",
    image: "/images/event2.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, USA",
    date: "July 20-21, 2026",
    time: "10:00 AM - 5:00 PM",
  },
  {
    id: "3",
    title: "Web Dev Expo",
    image: "/images/event3.png",
    slug: "web-dev-expo",
    location: "London, UK",
    date: "August 5-7, 2026",
    time: "9:30 AM - 7:00 PM",
  },
  {
    id: "4",
    title: "TypeScript Bootcamp",
    image: "/images/event4.png",
    slug: "typescript-bootcamp",
    location: "Berlin, Germany",
    date: "August 25-27, 2026",
    time: "9:00 AM - 5:00 PM",
  },
  {
    id: "5",
    title: "JavaScript Hackathon",
    image: "/images/event5.png",
    slug: "js-hackathon",
    location: "Toronto, Canada",
    date: "September 10-12, 2026",
    time: "8:00 AM - 11:59 PM",
  },
  {
    id: "6",
    title: "DevOps Summit",
    image: "/images/event6.png",
    slug: "devops-summit",
    location: "Sydney, Australia",
    date: "September 18-19, 2026",
    time: "9:00 AM - 6:00 PM",
  },
];
