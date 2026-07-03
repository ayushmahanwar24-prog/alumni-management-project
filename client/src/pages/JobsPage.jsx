import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../lib/api.js";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { ResourcePage } from "./ResourcePage.jsx";
import { useAuthStore } from "../store/authStore.js";

const columns = [
  { key: "title", label: "Title" },
  { key: "company", label: "Company" },
  { key: "location", label: "Location" },
  { key: "jobType", label: "Type" }
];

export const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    jobType: "Full-time"
  });
  const user = useAuthStore((state) => state.user);
  const canPost = user?.role === "admin" || user?.role === "company";

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/jobs", { params: { search: search || undefined } });
        setJobs(
          data.jobs.map((item) => ({
            id: item._id,
            title: item.title,
            company: item.company,
            location: item.location,
            jobType: item.jobType
          }))
        );
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/jobs", formData);
      toast.success("Job posted successfully!");
      setFormData({
        title: "",
        description: "",
        company: "",
        location: "",
        jobType: "Full-time"
      });
      setShowForm(false);
      const { data } = await api.get("/jobs");
      setJobs(
        data.jobs.map((item) => ({
          id: item._id,
          title: item.title,
          company: item.company,
          location: item.location,
          jobType: item.jobType
        }))
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div>
      {canPost && (
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-md bg-brand-700 px-4 py-2 text-white hover:bg-brand-800"
          >
            {showForm ? "Cancel" : "Post Job"}
          </button>
        </div>
      )}

      {showForm && canPost && (
        <form onSubmit={handleSubmit} className="mb-6 rounded-md border border-line bg-white p-5">
          <h3 className="mb-4 text-lg font-semibold">Post a New Job</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Job Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
              required
            />
            <textarea
              placeholder="Job Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
              rows="4"
              required
            />
            <input
              type="text"
              placeholder="Company Name"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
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
              value={formData.jobType}
              onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
              className="w-full rounded border border-line px-3 py-2"
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>
            <button type="submit" className="w-full rounded bg-brand-700 py-2 text-white hover:bg-brand-800">
              Post Job
            </button>
          </div>
        </form>
      )}

      <ResourcePage
        columns={columns}
        description="Explore job opportunities posted by employers and alumni network companies."
        emptyText="No job opportunities found. Check back soon!"
        isLoading={isLoading}
        items={jobs}
        onSearch={setSearch}
        search={search}
        title="Job Opportunities"
      />
    </div>
  );
};
