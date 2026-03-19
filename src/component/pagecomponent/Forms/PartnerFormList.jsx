import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";

const PartnerFormList = () => {
  const [partnerForms, setPartnerForms] = useState([]);
  const [filteredForms, setFilteredForms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const [refreshInterval, setRefreshInterval] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallpartner_form`);
      const data = await response.json();
      
      if (data.status) {
        setPartnerForms(data.data);
        setFilteredForms(data.data);
      } else {
        toast.error("Failed to fetch partner forms");
      }
    } catch (error) {
      console.error("Error fetching partner forms:", error);
      toast.error("Failed to fetch partner forms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredForms(partnerForms);
    } else {
      const filtered = partnerForms.filter(form =>
        form.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        form.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        form.phone?.includes(searchTerm) ||
        form.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        form.subject?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredForms(filtered);
    }
  }, [searchTerm, partnerForms]);

  const handleDeleteClick = async (p_id) => {
    if (!window.confirm("Are you sure you want to delete this partner form?")) {
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidpartner_form/${p_id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      
      if (data.status) {
        toast.success("Partner form deleted successfully");
        fetchData();
      } else {
        toast.error("Failed to delete partner form");
      }
    } catch (error) {
      console.error("Error deleting partner form:", error);
      toast.error("Failed to delete partner form");
    }
  };

  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Partner Form List"
          activepage="General"
          mainpage="Partner Form"
        />
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-body">
                <div className="text-center py-8">
                  <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
                  <p className="mt-2 text-gray-600">Loading partner forms...</p>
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
        currentpage="Partner Form List"
        activepage="General"
        mainpage="Partner Form"
      />
      
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex justify-between items-center">
                <h5 className="box-title">Partner Form List</h5>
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
                    <label htmlFor="partner-search" className="sr-only">Search</label>
                    <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4">
                      <i className="ti ti-search text-gray-400"></i>
                    </div>
                    <input
                      type="text"
                      id="partner-search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="p-2 pl-10 ti-form-input"
                      placeholder="Search by name, email, company..."
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="box-body">
              {filteredForms.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No partner forms found</p>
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
                        <th>Company Name</th>
                        <th>Subject</th>
                        <th className="text-center">Date</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredForms.map((form, index) => (
                        <PartnerFormRow
                          key={form.p_id}
                          form={form}
                          index={index + 1}
                          onDeleteClick={handleDeleteClick}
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

const PartnerFormRow = ({ form, index, onDeleteClick }) => {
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
        <div className="font-medium">{form.company_name || "N/A"}</div>
      </td>
      <td className="py-4 border-r">
        <div className="truncate max-w-xs" title={form.subject}>
          {form.subject || "N/A"}
        </div>
      </td>
      <td className="py-4 border-r text-center">{formatDate(form.created_at)}</td>
      <td className="py-4 text-center">
        <button
          onClick={() => onDeleteClick(form.p_id)}
          className="ti-btn ti-btn-danger ti-btn-sm"
          title="Delete"
        >
          <i className="ti ti-trash"></i>
        </button>
      </td>
    </tr>
  );
};

export default PartnerFormList;
