import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import { stripHtmlTags } from "../../../common/textUtils";

const EditVerticles = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const initialFormData = {
    name: "",
    short_des: "",
    sort_order: "",
    slug: "",
    breadcrumb: "",
    detail_title: "",
    detail_des: "",
    offerings_title: "",
    offerings_des: "",
    Application: "",
    status: 1,
    meta_title: "",
    meta_des: "",
    getintouch_des: "",
    why_vertical: "",
    brochure: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [logo, setLogo] = useState([]);
  const [bannerImage, setBannerImage] = useState([]);
  const [detailImg, setDetailImg] = useState([]);
  const [image, setImage] = useState([]);
  const [brochure, setBrochure] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [managerType, setManagerType] = useState('logo');
  const [loading, setLoading] = useState(true);
  
  // New state for dynamic offerings
  const [offerings, setOfferings] = useState([]);
  const [showOfferingsTable, setShowOfferingsTable] = useState(false);

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" },
  ];

  useEffect(() => {
    fetchVerticleData();
  }, [id]);

  const fetchVerticleData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidwebverticles/${id}`);
      const data = await response.json();
      
      if (data.status && data.data && data.data.length > 0) {
        const verticleData = data.data[0]; // Get the first element from the array
        setFormData({
          name: verticleData.name || "",
          short_des: verticleData.short_des || "",
          sort_order: verticleData.sort_order || "",
          slug: verticleData.slug || "",
          breadcrumb: verticleData.breadcrumb || "",
          detail_title: verticleData.detail_title || "",
          detail_des: verticleData.detail_des || "",
          offerings_title: verticleData.offerings_title || "",
          offerings_des: verticleData.offerings_des || "",
          Application: verticleData.Application || "",
          status: verticleData.status || 1,
          meta_title: verticleData.meta_title || "",
          meta_des: verticleData.meta_des || "",
          getintouch_des: verticleData.getintouch_des || "",
          why_vertical: verticleData.why_vertical || "",
          brochure: verticleData.brochure || "",
        });

        // Parse and set existing files
        if (verticleData.logo) {
          try {
            const logoFiles = JSON.parse(verticleData.logo);
            setLogo(logoFiles);
          } catch (e) {
            console.warn('Error parsing logo:', e);
          }
        }

        if (verticleData.banner_image) {
          try {
            const bannerFiles = JSON.parse(verticleData.banner_image);
            setBannerImage(bannerFiles);
          } catch (e) {
            console.warn('Error parsing banner image:', e);
          }
        }

        if (verticleData.detail_img) {
          try {
            const detailFiles = JSON.parse(verticleData.detail_img);
            setDetailImg(detailFiles);
          } catch (e) {
            console.warn('Error parsing detail image:', e);
          }
        }

        if (verticleData.image) {
          try {
            const imageFiles = JSON.parse(verticleData.image);
            setImage(imageFiles);
          } catch (e) {
            console.warn('Error parsing images:', e);
          }
        }

        if (verticleData.brochure) {
          try {
            const brochureFiles = JSON.parse(verticleData.brochure);
            setBrochure(brochureFiles);
          } catch (e) {
            console.warn('Error parsing brochure:', e);
          }
        }
      }
      
      // Fetch offerings for this vertical
      await fetchOfferings(id);
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching verticle data:", error);
      toast.error("Failed to fetch verticle data");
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
        return { file: bannerImage, fileSetter: setBannerImage };
      case 'detail':
        return { file: detailImg, fileSetter: setDetailImg };
      case 'image':
        return { file: image, fileSetter: setImage };
      case 'brochure':
        return { file: brochure, fileSetter: setBrochure };
      default:
        return { file: logo, fileSetter: setLogo };
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleStatusChange = (selectedOption) => {
    setFormData(prev => ({
      ...prev,
      status: selectedOption.value
    }));
  };

  // Functions for handling offerings
  const addNewOffering = () => {
    const newOffering = {
      id: Date.now(), // temporary ID
      offering_title: "",
      offering_description: ""
    };
    setOfferings([...offerings, newOffering]);
    setShowOfferingsTable(true);
  };

  const updateOffering = (id, field, value) => {
    setOfferings(prevOfferings =>
      prevOfferings.map(offering =>
        offering.id === id
          ? { ...offering, [field]: value }
          : offering
      )
    );
  };

  const removeOffering = (id) => {
    setOfferings(prevOfferings => prevOfferings.filter(offering => offering.id !== id));
    if (offerings.length === 1) {
      setShowOfferingsTable(false);
    }
  };

  // Fetch existing offerings
  const fetchOfferings = async (verticalId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/vertical-offerings/${verticalId}`);
      const data = await response.json();
      
      if (data.status && data.data.length > 0) {
        setOfferings(data.data);
        setShowOfferingsTable(true);
      }
    } catch (error) {
      console.error("Error fetching offerings:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Strip HTML tags from all text fields before sending
      const cleanedFormData = {
        ...formData,
        detail_des: stripHtmlTags(formData.detail_des),
        getintouch_des: stripHtmlTags(formData.getintouch_des),
        why_vertical: stripHtmlTags(formData.why_vertical),
      };

      const payload = {
        ...cleanedFormData,
        logo: JSON.stringify(logo),
        banner_image: JSON.stringify(bannerImage),
        detail_img: JSON.stringify(detailImg),
        image: JSON.stringify(image),
        brochure: JSON.stringify(brochure),
        offerings_data: offerings.filter(offering => 
          offering.offering_title.trim() && stripHtmlTags(offering.offering_description).trim()
        ).map(offering => ({
          ...offering,
          offering_description: stripHtmlTags(offering.offering_description)
        }))
      };

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebverticles/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      
      if (data.status) {
        toast.success("Verticle updated successfully!");
        navigate("/cms/general/verticles");
      } else {
        toast.error("Failed to update verticle");
      }
    } catch (error) {
      console.error("Error updating verticle:", error);
      toast.error("An error occurred while updating the verticle");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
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
        currentpage="Edit Verticle"
        activepage="General"
        mainpage="Edit Verticle"
      />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Edit Verticle</h5>
            </div>
            <div className="box-body">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter verticle name"
                      required
                    />
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Sort Order</label>
                    <input
                      type="number"
                      name="sort_order"
                      value={formData.sort_order}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter sort order"
                    />
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Short Description *</label>
                    <textarea
                      name="short_des"
                      value={formData.short_des}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      rows="4"
                      placeholder="Enter short description"
                      required
                    ></textarea>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Slug *</label>
                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter slug"
                      required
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

                  <div className="col-span-12">
                    <label className="ti-form-label">Detail Description</label>
                    <SunEditor
                      setContents={formData.detail_des}
                      onChange={(content) => {
                        setFormData(prev => ({
                          ...prev,
                          detail_des: content
                        }));
                      }}
                      setOptions={{
                        height: 200,
                        buttonList: [
                          ['undo', 'redo'],
                          ['font', 'fontSize', 'formatBlock'],
                          ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
                          ['fontColor', 'hiliteColor', 'textStyle'],
                          ['removeFormat'],
                          ['outdent', 'indent'],
                          ['align', 'horizontalRule', 'list', 'lineHeight'],
                          ['table', 'link', 'image', 'video'],
                          ['fullScreen', 'showBlocks', 'codeView'],
                          ['preview', 'print']
                        ]
                      }}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Offerings Title</label>
                    <input
                      type="text"
                      name="offerings_title"
                      value={formData.offerings_title}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter offerings title"
                    />
                  </div>

                  <div className="col-span-12">
                    <div className="flex justify-between items-center mb-4">
                      <label className="ti-form-label">Offerings Description</label>
                      <button
                        type="button"
                        onClick={addNewOffering}
                        className="ti-btn ti-btn-primary ti-btn-sm"
                      >
                        Add New
                      </button>
                    </div>
                    
                    {showOfferingsTable && offerings.length > 0 && (
                      <div className="overflow-x-auto mb-4">
                        <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 border-b text-left">No.</th>
                              <th className="px-4 py-2 border-b text-left">Offering Title</th>
                              <th className="px-4 py-2 border-b text-left">Offering Description</th>
                              <th className="px-4 py-2 border-b text-left">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {offerings.map((offering, index) => (
                              <tr key={offering.id} className="hover:bg-gray-50">
                                <td className="px-4 py-2 border-b">{index + 1}</td>
                                <td className="px-4 py-2 border-b">
                                  <input
                                    type="text"
                                    value={offering.offering_title}
                                    onChange={(e) => updateOffering(offering.id, 'offering_title', e.target.value)}
                                    className="ti-form-input w-full"
                                    placeholder="Enter offering title"
                                    required
                                  />
                                </td>
                                <td className="px-4 py-2 border-b">
                                  <div style={{minHeight: '120px'}}>
                                    <SunEditor
                                      setContents={offering.offering_description}
                                      onChange={(content) => updateOffering(offering.id, 'offering_description', content)}
                                      setOptions={{
                                        height: 120,
                                        placeholder: "Enter offering description",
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
                                  </div>
                                </td>
                                <td className="px-4 py-2 border-b">
                                  <button
                                    type="button"
                                    onClick={() => removeOffering(offering.id)}
                                    className="ti-btn ti-btn-danger ti-btn-sm"
                                  >
                                    Remove
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    {/* <SunEditor
                      setContents={formData.offerings_des}
                      onChange={(content) => {
                        setFormData(prev => ({
                          ...prev,
                          offerings_des: content
                        }));
                      }}
                      setOptions={{
                        height: 200,
                        buttonList: [
                          ['undo', 'redo'],
                          ['font', 'fontSize', 'formatBlock'],
                          ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
                          ['fontColor', 'hiliteColor', 'textStyle'],
                          ['removeFormat'],
                          ['outdent', 'indent'],
                          ['align', 'horizontalRule', 'list', 'lineHeight'],
                          ['table', 'link', 'image', 'video'],
                          ['fullScreen', 'showBlocks', 'codeView'],
                          ['preview', 'print']
                        ]
                      }}
                    /> */}
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Application</label>
                    <textarea
                      name="Application"
                      value={formData.Application}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      rows="3"
                      placeholder="Enter application details"
                    ></textarea>
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Get In Touch Description</label>
                    <SunEditor
                      setContents={formData.getintouch_des}
                      onChange={(content) => {
                        setFormData(prev => ({
                          ...prev,
                          getintouch_des: content
                        }));
                      }}
                      setOptions={{
                        height: 150,
                        buttonList: [
                          ['undo', 'redo'],
                          ['font', 'fontSize', 'formatBlock'],
                          ['bold', 'underline', 'italic', 'strike'],
                          ['fontColor', 'hiliteColor'],
                          ['removeFormat'],
                          ['align', 'list'],
                          ['link']
                        ]
                      }}
                    />
                  </div>

                  <div className="col-span-12">
                    <label className="ti-form-label">Why Vertical</label>
                    <SunEditor
                      setContents={formData.why_vertical}
                      onChange={(content) => {
                        setFormData(prev => ({
                          ...prev,
                          why_vertical: content
                        }));
                      }}
                      setOptions={{
                        height: 150,
                        buttonList: [
                          ['undo', 'redo'],
                          ['font', 'fontSize', 'formatBlock'],
                          ['bold', 'underline', 'italic', 'strike'],
                          ['fontColor', 'hiliteColor'],
                          ['removeFormat'],
                          ['align', 'list'],
                          ['link']
                        ]
                      }}
                    />
                  </div>

                  {/* File Upload Sections */}
                  {/* <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Logo</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <button
                        type="button"
                        onClick={() => openFileManager('logo')}
                        className="ti-btn ti-btn-primary"
                      >
                        Select Logo
                      </button>
                      {logo.length > 0 && (
                        <div className="mt-2">
                          <small className="text-success">
                            {logo.length} file(s) selected
                          </small>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Banner Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <button
                        type="button"
                        onClick={() => openFileManager('banner')}
                        className="ti-btn ti-btn-primary"
                      >
                        Select Banner Image
                      </button>
                      {bannerImage.length > 0 && (
                        <div className="mt-2">
                          <small className="text-success">
                            {bannerImage.length} file(s) selected
                          </small>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Detail Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <button
                        type="button"
                        onClick={() => openFileManager('detail')}
                        className="ti-btn ti-btn-primary"
                      >
                        Select Detail Image
                      </button>
                      {detailImg.length > 0 && (
                        <div className="mt-2">
                          <small className="text-success">
                            {detailImg.length} file(s) selected
                          </small>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Main Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <button
                        type="button"
                        onClick={() => openFileManager('image')}
                        className="ti-btn ti-btn-primary"
                      >
                        Select Main Image
                      </button>
                      {image.length > 0 && (
                        <div className="mt-2">
                          <small className="text-success">
                            {image.length} file(s) selected
                          </small>
                        </div>
                      )}
                    </div>
                  </div> */}





                  {/* <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Brochure</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <button
                        type="button"
                        onClick={() => openFileManager('brochure')}
                        className="ti-btn ti-btn-primary"
                      >
                        Select Brochure
                      </button>
                      {brochure.length > 0 && (
                        <div className="mt-2">
                          <small className="text-success">
                            {brochure.length} file(s) selected
                          </small>
                        </div>
                      )}
                    </div>
                  </div> */}

{/* File Upload Sections */}
<div className="col-span-12 md:col-span-6">
    <label className="ti-form-label">Logo</label>
    <div onClick={() => openFileManager('logo')} className="cursor-pointer">
        {logo.length > 0 ? (
            <div>
                <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full mb-2"
                >
                    Change Logo ({logo.length} selected)
                </button>
                <div className="grid grid-cols-2 gap-2">
                    {logo.slice(0, 4).map((file, i) => (
                        <div key={i} className="flex items-center justify-center bg-gray-100 rounded p-2">
                            <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${file}`}
                                className="h-16 w-auto object-contain"
                                alt="Logo Preview"
                                onError={(e) => {
                                    e.target.src = `${import.meta.env.VITE_CMS_URL}uploads/${file}`;
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        ) : (
            <button
                type="button"
                className="ti-btn ti-btn-outline-primary w-full"
            >
                <i className="ti ti-upload mr-2"></i>
                Select Logo
            </button>
        )}
    </div>
</div>

<div className="col-span-12 md:col-span-6">
    <label className="ti-form-label">Banner Image</label>
    <div onClick={() => openFileManager('banner')} className="cursor-pointer">
        {bannerImage.length > 0 ? (
            <div>
                <button
                    type="button"
                    className="ti-btn ti-btn-outline-secondary w-full mb-2"
                >
                    Change Banner ({bannerImage.length} selected)
                </button>
                <div className="grid grid-cols-2 gap-2">
                    {bannerImage.slice(0, 4).map((file, i) => (
                        <img
                            key={i}
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${file}`}
                            className="h-20 w-full object-cover rounded"
                            alt="Banner Preview"
                            onError={(e) => {
                                e.target.src = `${import.meta.env.VITE_CMS_URL}uploads/${file}`;
                            }}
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
                    {detailImg.slice(0, 4).map((file, i) => (
                        <img
                            key={i}
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${file}`}
                            className="h-20 w-full object-cover rounded"
                            alt="Detail Preview"
                            onError={(e) => {
                                e.target.src = `${import.meta.env.VITE_CMS_URL}uploads/${file}`;
                            }}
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

<div className="col-span-12 md:col-span-6">
    <label className="ti-form-label">Main Image</label>
    <div onClick={() => openFileManager('image')} className="cursor-pointer">
        {image.length > 0 ? (
            <div>
                <button
                    type="button"
                    className="ti-btn ti-btn-outline-warning w-full mb-2"
                >
                    Change Main Image ({image.length} selected)
                </button>
                <div className="grid grid-cols-2 gap-2">
                    {image.slice(0, 4).map((file, i) => (
                        <img
                            key={i}
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${file}`}
                            className="h-20 w-full object-cover rounded"
                            alt="Main Image Preview"
                            onError={(e) => {
                                e.target.src = `${import.meta.env.VITE_CMS_URL}uploads/${file}`;
                            }}
                        />
                    ))}
                </div>
            </div>
        ) : (
            <button
                type="button"
                className="ti-btn ti-btn-outline-warning w-full"
            >
                <i className="ti ti-upload mr-2"></i>
                Select Main Image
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
                    className="ti-btn ti-btn-outline-danger w-full mb-2"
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
                className="ti-btn ti-btn-outline-danger w-full"
            >
                <i className="ti ti-file-pdf mr-2"></i>
                Select Brochure PDF
            </button>
        )}
    </div>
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

                  <div className="col-span-12 md:col-span-6">
                    <label className="ti-form-label">Status</label>
                    <Select
                      options={statusOptions}
                      value={statusOptions.find(option => option.value === formData.status)}
                      onChange={handleStatusChange}
                      placeholder="Select status"
                      className="react-select-container"
                      classNamePrefix="react-select"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="ti-btn ti-btn-primary"
                  >
                    Update Verticle
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/cms/general/verticles")}
                    className="ti-btn ti-btn-secondary ml-3"
                  >
                    Cancel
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

export default EditVerticles;
