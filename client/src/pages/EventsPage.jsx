import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../lib/api.js";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { ResourcePage } from "./ResourcePage.jsx";

const columns = [
  { key: "name", label: "Event" },
  { key: "date", label: "Date" },
  { key: "mode", label: "Mode" },
  { key: "status", label: "Status" }
];

export const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/events");
        const filtered = data.events.filter((event) =>
          event.title.toLowerCase().includes(search.toLowerCase())
        );
        setEvents(
          filtered.map((event) => ({
            id: event._id,
            name: event.title,
            date: new Date(event.eventDate).toLocaleDateString(),
            mode: event.mode,
            status: new Date(event.eventDate) >= new Date() ? "Upcoming" : "Completed"
          }))
        );
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    loadEvents();
  }, [search]);

  return (
    <ResourcePage
      columns={columns}
      description="Plan reunions, mentorship sessions, webinars, and campus engagement programs for alumni and students."
      emptyText="No events found. Admin users can publish announcements and event updates."
      isLoading={isLoading}
      items={events}
      onSearch={setSearch}
      search={search}
      title="Events"
    />
  );
};
