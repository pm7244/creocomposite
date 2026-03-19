import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import { stripHtmlTags } from "../../../common/textUtils";

const EditApplication = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const initialFormData = {
    title: "",
    a_slug: "",
    des: "",
    tagline: "",
    breadcrumb: "",
    details_title: "",
    details_des: "",
    getintouch_des: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [image, setImage] = useState([]);
  const [bannerImg, setBannerImg] = useState([]);
  const [detailsImg, setDetailsImg] = useState([]);
  const [brochure, setBrochure] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [managerType, setManagerType] = useState('image');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchApplicationData();
    }
  }, [id]);

  const fetchApplicationData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidapplicant/${id}`);
      const data = await response.json();
      
      if (data.status && data.data) {
        const appData = data.data;
        setFormData({
          title: appData.title || "",
          a_slug: appData.a_slug || "",
          des: appData.des || "",
          tagline: appData.tagline || "",
          breadcrumb: appData.breadcrumb || "",
          details_title: appData.details_title || "",
          details_des: appData.details_des || "",
          getintouch_des: appData.getintouch_des || "",
          meta_title: appData.meta_title || "",
          meta_des: appData.meta_des || "",
          status: appData.status || 0,
        });
        
        // Parse JSON strings for file arrays
        try {
          const images = JSON.parse(appData.image || '[]');
          setImage(images);
        } catch (e) { setImage([]); }
        
        try {
          const banners = JSON.parse(appData.banner_img || '[]');
          setBannerImg(banners);
        } catch (e) { setBannerImg([]); }
        
        try {
          const details = JSON.parse(appData.details_img || '[]');
          setDetailsImg(details);
        } catch (e) { setDetailsImg([]); }
        
        try {
          const brochures = JSON.parse(appData.brochure || '[]');
          setBrochure(brochures);
        } catch (e) { setBrochure([]); }
        
        setLoading(false);
      } else {
        toast.error("Application not found");
        navigate("/cms/general/application");
      }
    } catch (error) {
      console.error("Error fetching application:", error);
      toast.error("Failed to load application data");
      setLoading(false);
    }
  };

  const openFileManager = (type) => {
    setManagerType(type);
    setManagerOpener(true);
  };

  const getFileManagerProps = () => {
    switch (managerType) {
      case 'banner':
        return { file: bannerImg, fileSetter: setBannerImg };
      case 'details':
        return { file: detailsImg, fileSetter: setDetailsImg };
      case 'brochure':
        return { file: brochure, fileSetter: setBrochure };
      default:
        return { file: image, fileSetter: setImage };
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const payload = {
        ...formData,
        image: JSON.stringify(image),
        banner_img: JSON.stringify(bannerImg),
        details_img: JSON.stringify(detailsImg),
        brochure: JSON.stringify(brochure),
      };

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidapplicant/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      
      if (data.status) {
        toast.success("Application updated successfully!");
        navigate("/cms/general/application");
      } else {
        toast.error("Failed to update application");
      }
    } catch (error) {
      console.error("Error updating application:", error);
      toast.error("An error occurred while updating the application");
    }
  };

  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Edit Application"
          activepage="Applications"
          mainpage="Edit Application"
        />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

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
            currentpage="Edit Application"
            activepage="Applications"
            mainpage="Edit Application"
        />
        <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12">
                <div className="box">
                    <div className="box-header">
                        <h5 className="box-title">Edit Application</h5>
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
                                        placeholder="Enter application title"
                                        required
                                    />
                                </div>

                                <div className="col-span-12 md:col-span-6">
                                    <label className="ti-form-label">Slug *</label>
                                    <input
                                        type="text"
                                        name="a_slug"
                                        value={formData.a_slug}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter slug"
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
                                    <label className="ti-form-label">Tagline</label>
                                    <input
                                        type="text"
                                        name="tagline"
                                        value={formData.tagline}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter tagline"
                                    />
                                </div>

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

                                <div className="col-span-12 md:col-span-6">
                                    <label className="ti-form-label">Details Title</label>
                                    <input
                                        type="text"
                                        name="details_title"
                                        value={formData.details_title}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter details title"
                                    />
                                </div>

                                <div className="col-span-12">
                                    <label className="ti-form-label">Details Description</label>
                                    <SunEditor
                                        setContents={formData.details_des}
                                        onChange={(content) => setFormData(prev => ({ ...prev, details_des: content }))}
                                        setOptions={{
                                            height: 300,
                                            buttonList: [
                                                ["undo", "redo"],
                                                ["font", "fontSize", "formatBlock"],
                                                ["paragraphStyle", "blockquote"],
                                                ["bold", "underline", "italic", "strike", "subscript", "superscript"],
                                                ["fontColor", "hiliteColor"],
                                                ["removeFormat"],
                                                "/",
                                                ["outdent", "indent"],
                                                ["align", "horizontalRule", "list", "lineHeight"],
                                                ["table", "link", "image"],
                                                ["fullScreen", "showBlocks", "codeView"],
                                                ["preview", "print"]
                                            ]
                                        }}
                                        placeholder="Enter details description"
                                    />
                                </div>

                                <div className="col-span-12">
                                    <label className="ti-form-label">Get In Touch Description</label>
                                    <textarea
                                        name="getintouch_des"
                                        value={formData.getintouch_des}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        rows="3"
                                        placeholder="Enter get in touch description"
                                    ></textarea>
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

                                {/* Image Upload Sections */}
                                <div className="col-span-12 md:col-span-6">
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
                                                            alt="Preview"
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

                                <div className="col-span-12 md:col-span-6">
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

                                <div className="col-span-12 md:col-span-6">
                                    <label className="ti-form-label">Details Image</label>
                                    <div onClick={() => openFileManager('details')} className="cursor-pointer">
                                        {detailsImg.length > 0 ? (
                                            <div>
                                                <button
                                                    type="button"
                                                    className="ti-btn ti-btn-outline-success w-full mb-2"
                                                >
                                                    Change Details Image ({detailsImg.length} selected)
                                                </button>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {detailsImg.slice(0, 4).map((img, i) => (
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
                                                Select Details Image
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="col-span-12 md:col-span-6">
                                    <label className="ti-form-label">Brochure (PDF)</label>
                                    <div onClick={() => openFileManager('brochure')} className="cursor-pointer">
                                        {brochure.length > 0 ? (
                                            <div>
                                                <button
                                                    type="button"
                                                    className="ti-btn ti-btn-outline-warning w-full mb-2"
                                                >
                                                    <i className="ti ti-file-pdf mr-2"></i>
                                                    Change Brochure ({brochure.length} selected)
                                                </button>
                                                <div className="space-y-2">
                                                    {brochure.slice(0, 3).map((file, i) => (
                                                        <div key={i} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                                                            <i className="ti ti-file-pdf text-red-500"></i>
                                                            <span className="text-sm">{file}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                className="ti-btn ti-btn-outline-warning w-full"
                                            >
                                                <i className="ti ti-file-pdf mr-2"></i>
                                                Select Brochure PDF
                                            </button>
                                        )}
                                    </div>
                                </div>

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
                            </div>

                            <div className="flex justify-end mt-6 space-x-3">
                                <button
                                    type="button"
                                    onClick={() => navigate("/cms/general/application")}
                                    className="ti-btn ti-btn-light"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="ti-btn ti-btn-primary"
                                >
                                    Update Application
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

export default EditApplication;
