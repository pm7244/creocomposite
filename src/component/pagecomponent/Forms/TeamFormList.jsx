import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";

const TeamFormList = () => {
  const [teamForms, setTeamForms] = useState([]);
  const [filteredForms, setFilteredForms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const [refreshInterval, setRefreshInterval] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallteam_form`);
      const data = await response.json();
      
      if (data.status) {
        setTeamForms(data.data);
        setFilteredForms(data.data);
      } else {
        toast.error("Failed to fetch team forms");
      }
    } catch (error) {
      console.error("Error fetching team forms:", error);
      toast.error("Failed to fetch team forms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredForms(teamForms);
    } else {
      const filtered = teamForms.filter(form =>
        form.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        form.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        form.phone?.includes(searchTerm) ||
        form.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        form.experience?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredForms(filtered);
    }
  }, [searchTerm, teamForms]);

  const handleDeleteClick = async (t_id) => {
    if (!window.confirm("Are you sure you want to delete this team form?")) {
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidteam_form/${t_id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      
      if (data.status) {
        toast.success("Team form deleted successfully");
        fetchData();
      } else {
        toast.error("Failed to delete team form");
      }
    } catch (error) {
      console.error("Error deleting team form:", error);
      toast.error("Failed to delete team form");
    }
  };

  const handleDownloadResume = (resumePath, candidateName) => {
    if (!resumePath) {
      toast.error("No resume available for download");
      return;
    }
    
    // Create download link
    const link = document.createElement("a");
    link.href = `${import.meta.env.VITE_CMS_URL}${resumePath}`;
    link.download = `${candidateName}_Resume.pdf`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Team Form List"
          activepage="General"
          mainpage="Team Form"
        />
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-body">
                <div className="text-center py-8">
                  <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
                  <p className="mt-2 text-gray-600">Loading team forms...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        currentpage="Team Form List"
        activepage="General"
        mainpage="Team Form"
      />
      
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex justify-between items-center">
                <h5 className="box-title">Team Form List</h5>
                <div className="flex items-center gap-4">
                 
                  <button
                    onClick={fetchData}
                    className="ti-btn ti-btn-primary ti-btn-sm"
                    title="Manual Refresh"
                  >
                    <i className="ti ti-refresh mr-1"></i>
                    Refresh
                  </button>
                  <div className="relative sm:max-w-xs w-full">
                    <label htmlFor="team-search" className="sr-only">Search</label>
                    <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4">
                      <i className="ti ti-search text-gray-400"></i>
                    </div>
                    <input
                      type="text"
                      id="team-search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="p-2 pl-10 ti-form-input"
                      placeholder="Search by name, email, position..."
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="box-body">
              {filteredForms.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No team forms found</p>
                </div>
              ) : (
                <div className="overflow-auto table-bordered">
                  <table className="ti-custom-table ti-striped-table ti-custom-table-hover">
                    <thead>
                      <tr className="border-b">
                        <th className="w-16 text-center">#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th className="text-center">Phone No.</th>
                        <th>Position</th>
                        <th className="text-center">Experience</th>
                        <th className="text-center">Resume</th>
                        <th className="text-center">Date</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredForms.map((form, index) => (
                        <TeamFormRow
                          key={form.t_id}
                          form={form}
                          index={index + 1}
                          onDeleteClick={handleDeleteClick}
                          onDownloadResume={handleDownloadResume}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamFormRow = ({ form, index, onDeleteClick, onDownloadResume }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <tr className="border-b">
      <td className="text-center py-4 border-r">{index}</td>
      <td className="py-4 border-r">
        <div className="font-medium">{form.name || "N/A"}</div>
      </td>
      <td className="py-4 border-r">
        <div className="text-blue-600">{form.email || "N/A"}</div>
      </td>
      <td className="py-4 border-r text-center">{form.phone || "N/A"}</td>
      <td className="py-4 border-r">
        <div className="font-medium">{form.position || "N/A"}</div>
      </td>
      <td className="py-4 border-r text-center">{form.experience || "N/A"}</td>
      <td className="py-4 border-r text-center">
        {form.resume_path ? (
          <button
            onClick={() => onDownloadResume(form.resume_path, form.name)}
            className="ti-btn ti-btn-primary ti-btn-sm"
            title="Download Resume"
          >
            <i className="ti ti-download mr-1"></i>
            Resume
          </button>
        ) : (
          <span className="text-gray-400">No Resume</span>
        )}
      </td>
      <td className="py-4 border-r text-center">{formatDate(form.created_at)}</td>
      <td className="py-4 text-center">
        <button
          onClick={() => onDeleteClick(form.t_id)}
          className="ti-btn ti-btn-danger ti-btn-sm"
          title="Delete"
        >
          <i className="ti ti-trash"></i>
        </button>
      </td>
    </tr>
  );
};

export default TeamFormList;
