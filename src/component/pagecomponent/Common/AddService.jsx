import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import { stripHtmlTags } from "../../../common/textUtils";

const AddService = () => {
  const navigate = useNavigate();
  
  const initialFormData = {
    title: "",
    des: "",
    tag: "",
    slug: "",
    breadcrumb: "",
    detail_title: "",
    detail_des: "",
    getintouch_des: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [image, setImage] = useState([]);
  const [bannerImg, setBannerImg] = useState([]);
  const [detailImg, setDetailImg] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [managerType, setManagerType] = useState('image');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const openFileManager = (type) => {
    setManagerType(type);
    setManagerOpener(true);
  };

  const getFileManagerProps = () => {
    switch (managerType) {
      case 'banner':
        return { file: bannerImg, fileSetter: setBannerImg };
      case 'detail':
        return { file: detailImg, fileSetter: setDetailImg };
      default:
        return { file: image, fileSetter: setImage };
    }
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
      newFormData.slug = generateSlug(value);
    }
    
    // Track if user manually edits slug
    if (name === 'slug') {
      setSlugManuallyEdited(true);
    }
    
    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Strip HTML tags from all text fields before sending
      const cleanedFormData = {
        ...formData,
        des: stripHtmlTags(formData.des),
        detail_des: stripHtmlTags(formData.detail_des),
        getintouch_des: stripHtmlTags(formData.getintouch_des),
      };

      const payload = {
        ...cleanedFormData,
        image: JSON.stringify(image),
        banner_img: JSON.stringify(bannerImg),
        detail_img: JSON.stringify(detailImg),
      };

      console.log('Payload being sent:', payload);

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/createservice`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log('Response from server:', data);
      
      if (data.status) {
        toast.success("Service created successfully!");
        navigate("/cms/general/service");
      } else {
        toast.error("Failed to create service");
      }
    } catch (error) {
      console.error("Error creating service:", error);
      toast.error("An error occurred while creating the service");
    }
  };

  if (managerOpener) {
    return (
      <Filemanagermain
        ratio={1.56}
        file={getFileManagerProps().file}
        fileSetter={getFileManagerProps().fileSetter}
        openSetter={setManagerOpener}
      />
    );
  }

  return (
    <div>
      <PageHeader
        currentpage="Add Service"
        activepage="General"
        mainpage="Add Service"
      />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Add New Service</h5>
            </div>
            <div className="box-body">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-12 gap-4">
                  
                  {/* Title */}
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter service title"
                      required
                    />
                  </div>

                  {/* Tag */}
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Tag</label>
                    <input
                      type="text"
                      name="tag"
                      value={formData.tag}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter service tag"
                    />
                  </div>

                  {/* Description */}
                  <div className="col-span-12">
                    <label className="ti-form-label">Description *</label>
                    <textarea
                      name="des"
                      value={formData.des}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      rows="4"
                      placeholder="Enter service description"
                      required
                    ></textarea>
                  </div>

                  {/* Slug */}
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">
                      Slug * 
                      <small className="text-gray-500 ml-2">(Auto-generated from title)</small>
                    </label>
                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Auto-generated from title"
                      required
                    />
                  </div>

                  {/* Breadcrumb */}
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Breadcrumb</label>
                    <input
                      type="text"
                      name="breadcrumb"
                      value={formData.breadcrumb}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter breadcrumb text"
                    />
                  </div>

                  {/* Detail Title */}
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Detail Title</label>
                    <input
                      type="text"
                      name="detail_title"
                      value={formData.detail_title}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter detail title"
                    />
                  </div>

                  {/* Status */}
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Status</label>
                    <Select
                      value={{
                        value: formData.status,
                        label: formData.status ? "Active" : "Inactive"
                      }}
                      onChange={(option) => setFormData(prev => ({ ...prev, status: option.value }))}
                      options={[
                        { value: 1, label: "Active" },
                        { value: 0, label: "Inactive" }
                      ]}
                      classNamePrefix="react-select"
                    />
                  </div>

                  {/* Detail Description */}
                  <div className="col-span-12">
                    <label className="ti-form-label">Detail Description</label>
                    <SunEditor
                      setContents={formData.detail_des}
                      onChange={(content) => {
                        // Store the HTML content but it will be stripped before sending
                        setFormData(prev => ({
                          ...prev,
                          detail_des: content
                        }));
                      }}
                      setOptions={{
                        height: 200,
                        buttonList: [
                          ['undo', 'redo'],
                          ['font', 'fontSize'],
                          ['bold', 'underline', 'italic', 'strike'],
                          ['fontColor', 'hiliteColor'],
                          ['removeFormat'],
                          ['align', 'list'],
                          ['link']
                        ]
                      }}
                    />
                    <small className="text-gray-500 mt-1">Note: Only plain text will be stored, HTML formatting will be removed.</small>
                  </div>

                  {/* Get In Touch Description */}
                  <div className="col-span-12">
                    <label className="ti-form-label">Get In Touch Description</label>
                    <SunEditor
                      setContents={formData.getintouch_des}
                      onChange={(content) => {
                        // Store the HTML content but it will be stripped before sending
                        setFormData(prev => ({
                          ...prev,
                          getintouch_des: content
                        }));
                      }}
                      setOptions={{
                        height: 150,
                        buttonList: [
                          ['undo', 'redo'],
                          ['font', 'fontSize'],
                          ['bold', 'underline', 'italic', 'strike'],
                          ['fontColor', 'hiliteColor'],
                          ['removeFormat'],
                          ['align', 'list'],
                          ['link']
                        ]
                      }}
                    />
                    <small className="text-gray-500 mt-1">Note: Only plain text will be stored, HTML formatting will be removed.</small>
                  </div>

                  {/* SEO Fields */}
                  <div className="col-span-12">
                    <h6 className="text-lg font-semibold mb-4">SEO Information</h6>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Meta Title</label>
                    <input
                      type="text"
                      name="meta_title"
                      value={formData.meta_title}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter meta title"
                    />
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Meta Description</label>
                    <textarea
                      name="meta_des"
                      value={formData.meta_des}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      rows="3"
                      placeholder="Enter meta description"
                    ></textarea>
                  </div>

                  {/* File Upload Sections */}
                  <div className="col-span-12">
                    <h6 className="text-lg font-semibold mb-4">Images</h6>
                  </div>

                  <div className="col-span-12 md:col-span-4">
                    <label className="ti-form-label">Main Image</label>
                    <div onClick={() => openFileManager('image')} className="cursor-pointer">
                      {image.length > 0 ? (
                        <div>
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full mb-2"
                          >
                            Change Image ({image.length} selected)
                          </button>
                          <div className="grid grid-cols-2 gap-2">
                            {image.slice(0, 4).map((img, i) => (
                              <img
                                key={i}
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                                className="h-20 w-full object-cover rounded"
                                alt="Service"
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-primary w-full"
                        >
                          <i className="ti ti-upload mr-2"></i>
                          Select Main Image
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-4">
                    <label className="ti-form-label">Banner Image</label>
                    <div onClick={() => openFileManager('banner')} className="cursor-pointer">
                      {bannerImg.length > 0 ? (
                        <div>
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-secondary w-full mb-2"
                          >
                            Change Banner ({bannerImg.length} selected)
                          </button>
                          <div className="grid grid-cols-2 gap-2">
                            {bannerImg.slice(0, 4).map((img, i) => (
                              <img
                                key={i}
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                                className="h-20 w-full object-cover rounded"
                                alt="Banner"
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-secondary w-full"
                        >
                          <i className="ti ti-upload mr-2"></i>
                          Select Banner Image
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-4">
                    <label className="ti-form-label">Detail Image</label>
                    <div onClick={() => openFileManager('detail')} className="cursor-pointer">
                      {detailImg.length > 0 ? (
                        <div>
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-success w-full mb-2"
                          >
                            Change Detail Image ({detailImg.length} selected)
                          </button>
                          <div className="grid grid-cols-2 gap-2">
                            {detailImg.slice(0, 4).map((img, i) => (
                              <img
                                key={i}
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                                className="h-20 w-full object-cover rounded"
                                alt="Details"
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-success w-full"
                        >
                          <i className="ti ti-upload mr-2"></i>
                          Select Detail Image
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6 space-x-3">
                  <button
                    type="button"
                    onClick={() => navigate("/cms/general/service")}
                    className="ti-btn ti-btn-light"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="ti-btn ti-btn-primary"
                  >
                    Create Service
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddService;
