import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../lib/api.js";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { ResourcePage } from "./ResourcePage.jsx";
import { useAuthStore } from "../store/authStore.js";

const columns = [
  { key: "title", label: "Title" },
  { key: "eventDate", label: "Date" },
  { key: "location", label: "Location" },
  { key: "eventType", label: "Type" }
];

export const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventDate: "",
    location: "",
    eventType: "Meetup"
  });
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const loadEvents = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/events");
        setEvents(
          data.events.map((item) => ({
            id: item._id,
            title: item.title,
            eventDate: new Date(item.eventDate).toLocaleDateString(),
            location: item.location,
            eventType: item.eventType
          }))
        );
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    loadEvents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/events", formData);
      toast.success("Event created successfully!");
      setFormData({
        title: "",
        description: "",
        eventDate: "",
        location: "",
        eventType: "Meetup"
      });
      setShowForm(false);
      const { data } = await api.get("/events");
      setEvents(
        data.events.map((item) => ({
          id: item._id,
          title: item.title,
          eventDate: new Date(item.eventDate).toLocaleDateString(),
          location: item.location,
          eventType: item.eventType
        }))
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div>
      {isAdmin && (
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-md bg-brand-700 px-4 py-2 text-white hover:bg-brand-800"
          >
            {showForm ? "Cancel" : "Create Event"}
          </button>
        </div>
      )}

      {showForm && isAdmin && (
        <form onSubmit={handleSubmit} className="mb-6 rounded-md border border-line bg-white p-5">
          <h3 className="mb-4 text-lg font-semibold">Create New Event</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Event Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
              required
            />
            <textarea
              placeholder="Event Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
              rows="4"
              required
            />
            <input
              type="datetime-local"
              value={formData.eventDate}
              onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
              required
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
              required
            />
            <select
              value={formData.eventType}
              onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
            >
              <option>Webinar</option>
              <option>Meetup</option>
              <option>Conference</option>
              <option>Workshop</option>
              <option>Networking</option>
            </select>
            <button type="submit" className="w-full rounded bg-brand-700 py-2 text-white hover:bg-brand-800">
              Create Event
            </button>
          </div>
        </form>
      )}

      <ResourcePage
        columns={columns}
        description="Discover upcoming alumni events, webinars, and networking opportunities."
        emptyText="No events scheduled yet. Check back soon!"
        isLoading={isLoading}
        items={events}
        search=""
        title="Events"
      />
    </div>
  );
};
