import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../lib/api.js";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { ResourcePage } from "./ResourcePage.jsx";

const columns = [
  { key: "role", label: "Role" },
  { key: "company", label: "Company" },
  { key: "location", label: "Location" },
  { key: "type", label: "Type" }
];

export const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/jobs", { params: { search: search || undefined } });
        setJobs(
          data.jobs.map((job) => ({
            id: job._id,
            role: job.title,
            company: job.companyName,
            location: job.location,
            type: job.type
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

  return (
    <ResourcePage
      columns={columns}
      description="Share company-posted opportunities, internships, and placement leads with students and recent graduates."
      emptyText="No job opportunities found. Company users can publish recruitment posts."
      isLoading={isLoading}
      items={jobs}
      onSearch={setSearch}
      search={search}
      title="Jobs"
    />
  );
};
