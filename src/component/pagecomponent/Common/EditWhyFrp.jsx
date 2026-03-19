import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";

const EditWhyFrp = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const initialFormData = {
    title: "",
    f_slug: "",
    des: "",
    icon: [],
    status: 1,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [icon, setIcon] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidwhyfrp/${id}`);
      const result = await response.json();
      
      if (result.status && result.data && result.data.length > 0) {
        const whyfrpData = result.data[0];
        
        let parsedIcon = [];
        try {
          parsedIcon = whyfrpData.icon ? JSON.parse(whyfrpData.icon) : [];
        } catch (e) {
          console.log("Error parsing icon JSON:", e);
        }

        setIcon(parsedIcon);
        setFormData({
          title: whyfrpData.title || "",
          f_slug: whyfrpData.f_slug || "",
          des: whyfrpData.des || "",
          icon: parsedIcon,
          status: whyfrpData.status || 1,
        });
      } else {
        toast.error("Failed to fetch Why FRP data");
        navigate("/cms/general/whyfrp");
      }
    } catch (error) {
      console.error("Error fetching Why FRP data:", error);
      toast.error("An error occurred while fetching data");
      navigate("/cms/general/whyfrp");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  useEffect(() => {
    setFormData(prev => ({ ...prev, icon: icon }));
  }, [icon]);

  const openFileManager = () => {
    setManagerOpener(true);
  };

  // Function to generate slug from text
  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Update the form data
    const newFormData = {
      ...formData,
      [name]: value
    };
    
    // Auto-generate slug when title changes
    if (name === 'title' && value.trim()) {
      newFormData.f_slug = generateSlug(value);
    }
    
    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const submitData = {
        ...formData,
        icon: JSON.stringify(icon),
      };

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwhyfrp/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.status) {
        toast.success("Why FRP updated successfully!");
        navigate("/cms/general/whyfrp");
      } else {
        toast.error(result.message || "Failed to update Why FRP");
      }
    } catch (error) {
      console.error("Error updating Why FRP:", error);
      toast.error("An error occurred while updating Why FRP");
    }
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" },
  ];

  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Edit Why FRP"
          activepage="Why FRP"
          mainpage="Edit Why FRP"
        />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (managerOpener) {
    return (
      <Filemanagermain
        file={icon}
        ratio="1/1"
        fileSetter={setIcon}
        openSetter={setManagerOpener}
      />
    );
  }

  return (
    <div>
      <PageHeader
        currentpage="Edit Why FRP"
        activepage="Why FRP"
        mainpage="Edit Why FRP"
      />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Edit Why FRP</h5>
            </div>
            <div className="box-body">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter Why FRP title"
                      required
                    />
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">
                      Slug * 
                      <small className="text-gray-500 ml-2">(Auto-generated from title)</small>
                    </label>
                    <input
                      type="text"
                      name="f_slug"
                      value={formData.f_slug}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Auto-generated from title"
                      required
                    />
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Description *</label>
                    <textarea
                      name="des"
                      value={formData.des}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      rows="4"
                      placeholder="Enter description"
                      required
                    ></textarea>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Status *</label>
                    <Select
                      name="status"
                      value={statusOptions.find(option => option.value === formData.status)}
                      onChange={(selectedOption) =>
                        setFormData({ ...formData, status: selectedOption.value })
                      }
                      options={statusOptions}
                      className="react-select"
                      classNamePrefix="react-select"
                      placeholder="Select Status"
                      isSearchable={false}
                      required
                    />
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Icon</label>
                    <div className="mb-3">
                      <button
                        type="button"
                        onClick={openFileManager}
                        className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                      >
                        Change Icon <i className="ti ti-file-plus ml-2"></i>
                      </button>
                    </div>
                    {icon.length > 0 && (
                      <div className="grid grid-cols-12 gap-2 mt-3">
                        {icon.map((pathFile, index) => (
                          <img
                            key={index}
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                            className="col-span-2 h-20 rounded object-cover"
                            alt="Icon"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="col-span-12">
                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => navigate("/cms/general/whyfrp")}
                        className="ti-btn ti-btn-outline-secondary"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="ti-btn ti-btn-primary"
                      >
                        Update Why FRP
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditWhyFrp;