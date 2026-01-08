import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import events from "@/lib/constants";

const page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for every dev <br />
        Event you Can't miss
      </h1>
      <p className="text-center mt-5">
        Lorem ipsum, dolor sit amet consectetur adipisicing.
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        Featured Events
        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
