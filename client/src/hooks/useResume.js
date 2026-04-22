import { useState } from "react";
import api from "../utils/api";

export const useResume = () => {
  const [loading, setLoading]   = useState(false);
  const [error,   setError]     = useState(null);

  // Upload + analyze
  const uploadResume = async (file, mode = "standard", jobDescription = "") => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("mode", mode);
      if (jobDescription) formData.append("jobDescription", jobDescription);

      const { data } = await api.post("/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data.resume;
    } catch (err) {
      const msg = err.response?.data?.message || "Upload failed. Please try again.";
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Fetch history
  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("/resume/history");
      return data.resumes;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load history.");
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Fetch single resume
  const fetchOne = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(`/resume/${id}`);
      return data.resume;
    } catch (err) {
      setError(err.response?.data?.message || "Resume not found.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Job match on existing resume
  const matchJob = async (resumeId, jobDescription) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post(`/resume/${resumeId}/match`, { jobDescription });
      return data;
    } catch (err) {
      setError(err.response?.data?.message || "Job match failed.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete
  const deleteResume = async (id) => {
    try {
      await api.delete(`/resume/${id}`);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed.");
      return false;
    }
  };

  return { loading, error, uploadResume, fetchHistory, fetchOne, matchJob, deleteResume };
};