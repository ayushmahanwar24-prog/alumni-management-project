import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../lib/api.js";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { ResourcePage } from "./ResourcePage.jsx";

const columns = [
  { key: "name", label: "Name" },
  { key: "batch", label: "Batch" },
  { key: "department", label: "Department" },
  { key: "company", label: "Company" }
];

export const AlumniPage = () => {
  const [alumni, setAlumni] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get("/alumni", { params: { search: search || undefined } });
        setAlumni(
          data.alumni.map((item) => ({
            id: item._id,
            name: item.fullName,
            batch: item.batch,
            department: item.department,
            company: item.employment?.company || "-"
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
      description="Maintain verified alumni profiles with graduation details, departments, current roles, CV links, and contact-ready records."
      emptyText="No alumni profiles found. Add a profile to start building the cloud directory."
      isLoading={isLoading}
      items={alumni}
      onSearch={setSearch}
      search={search}
      title="Alumni"
    />
  );
};
