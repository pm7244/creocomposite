import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";

const AddWhyFrp = () => {
  const navigate = useNavigate();
  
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
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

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
    
    // Auto-generate slug when title changes, but only if user hasn't manually edited slug
    if (name === 'title' && value.trim() && !slugManuallyEdited) {
      newFormData.f_slug = generateSlug(value);
    }
    
    // Track if user manually edits slug
    if (name === 'f_slug') {
      setSlugManuallyEdited(true);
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

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/createwhyfrp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.status) {
        toast.success("Why FRP created successfully!");
        navigate("/cms/general/Whyfrp");
      } else {
        toast.error(result.message || "Failed to create Why FRP");
      }
    } catch (error) {
      console.error("Error creating Why FRP:", error);
      toast.error("An error occurred while creating Why FRP");
    }
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" },
  ];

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
        currentpage="Add Why FRP"
        activepage="Why FRP"
        mainpage="Add Why FRP"
      />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Add New Why FRP</h5>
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
                        Select Icon <i className="ti ti-file-plus ml-2"></i>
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
                        onClick={() => navigate("/cms/general/Whyfrp")}
                        className="ti-btn ti-btn-outline-secondary"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="ti-btn ti-btn-primary"
                      >
                        Create Why FRP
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

export default AddWhyFrp;
