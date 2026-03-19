import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

const About = () => {
  const [coverImg, setCoverImg] = useState([]);
  const [aImg, setAImg] = useState([]);
  const [missionImg, setMissionImg] = useState([]);
  const [visionImg, setVisionImg] = useState([]);
  const [managerOpener, setManagerOpener] = useState(0);
  const [values, setValues] = useState({
    about_tile: '',
    meta_title: '',
    meta_des: '',
    a_des: '',
    a_des_html: '', // For SunEditor display
    breadcrumb: '',
    cover_img: [],
    mv_title: '',
    mission_dimension: '',
    vision_dimension: '',
    mission_image: [],
    vision_image: [],
    team_title: '',
    a_img: [],
    status: 1
  });

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallabout`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (data.status && data.data && data.data.length > 0) {
          const aboutData = data.data[0];
          
          let parsedCoverImg = [];
          let parsedAImg = [];
          let parsedMissionImg = [];
          let parsedVisionImg = [];

          try {
            parsedCoverImg = aboutData.cover_img ? JSON.parse(aboutData.cover_img) : [];
            parsedAImg = aboutData.a_img ? JSON.parse(aboutData.a_img) : [];
            parsedMissionImg = aboutData.mission_image ? JSON.parse(aboutData.mission_image) : [];
            parsedVisionImg = aboutData.vision_image ? JSON.parse(aboutData.vision_image) : [];
          } catch (e) {
            console.error("Error parsing JSON fields:", e);
            toast.warn("Some data fields had parsing errors");
          }

          setCoverImg(parsedCoverImg);
          setAImg(parsedAImg);
          setMissionImg(parsedMissionImg);
          setVisionImg(parsedVisionImg);
          
          setValues({
            ...aboutData,
            a_des_html: aboutData.a_des || '', // Set HTML version for editor
            cover_img: parsedCoverImg,
            a_img: parsedAImg,
            mission_image: parsedMissionImg,
            vision_image: parsedVisionImg,
          });
        } else {
          toast.warn("No about data found");
        }
      })
      .catch((err) => {
        toast.error("Failed to fetch about data");
        console.error("Fetch error:", err.message);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setValues(prev => ({ ...prev, cover_img: coverImg }));
  }, [coverImg]);

  useEffect(() => {
    setValues(prev => ({ ...prev, a_img: aImg }));
  }, [aImg]);

  useEffect(() => {
    setValues(prev => ({ ...prev, mission_image: missionImg }));
  }, [missionImg]);

  useEffect(() => {
    setValues(prev => ({ ...prev, vision_image: visionImg }));
  }, [visionImg]);

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleEditorChange = (content) => {
    // Convert HTML content to plain text
    const stripHtmlTags = (html) => {
      // Create a temporary div element to parse HTML
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      
      // Get plain text and replace &nbsp; with regular spaces
      let plainText = tempDiv.textContent || tempDiv.innerText || '';
      
      // Replace multiple spaces and HTML entities with single spaces
      plainText = plainText
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
      
      return plainText;
    };
    
    const plainText = stripHtmlTags(content);
    setValues(prev => ({ 
      ...prev, 
      a_des: plainText,
      a_des_html: content // Keep HTML version for editor display
    }));
  };

  // SunEditor configuration
  const sunEditorOptions = {
    buttonList: [
      ['undo', 'redo'],
      ['font', 'fontSize', 'formatBlock'],
      ['paragraphStyle', 'blockquote'],
      ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
      ['fontColor', 'hiliteColor', 'textStyle'],
      '/', 
      ['removeFormat'],
      ['outdent', 'indent'],
      ['align', 'horizontalRule', 'list', 'lineHeight'],
      ['table', 'link', 'image', 'video'],
      ['fullScreen', 'showBlocks', 'codeView'],
      ['preview', 'print']
    ],
    height: 300,
    minHeight: 200,
    placeholder: "Enter About Description...",
    imageUploadUrl: `${import.meta.env.VITE_CMS_URL}api/upload-image`,
    imageUploadHeader: {
      'Content-Type': 'multipart/form-data'
    },
    imageUploadSizeLimit: 5000000,
    imageAccept: '.jpg,.jpeg,.png,.gif,.bmp,.webp'
  };

  const submitFetcher = () => {
    // Exclude a_des_html from submission, only send plain text a_des
    const { a_des_html, ...dataToSubmit } = values;
    
    const data = {
      ...dataToSubmit,
      cover_img: JSON.stringify(values.cover_img),
      a_img: JSON.stringify(values.a_img),
      mission_image: JSON.stringify(values.mission_image),
      vision_image: JSON.stringify(values.vision_image),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidabout/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((result) => {
        if (result.status) {
          toast.success("About Page updated Successfully");
          // Optionally refresh data
          fetchData();
        } else {
          toast.error(result.message || "Failed to update about page");
        }
      })
      .catch((err) => {
        toast.error("Error updating about page");
        console.error("Submit error:", err.message);
      });
  };

  const handleSubmitAbout = () => {
    // Validation
    if (!values.about_tile || values.about_tile.trim() === '') {
      toast.error("About Title is required");
      return;
    }
    
    // Validate about description (now plain text)
    if (!values.a_des || values.a_des.trim() === '') {
      toast.error("About Description is required");
      return;
    }
    
    submitFetcher();
  };

  return (
    <>
      {managerOpener === 1 ? (
        <Filemanagermain
          file={coverImg}
          ratio="16/9"
          fileSetter={setCoverImg}
          openSetter={setManagerOpener}
          modal_id="cover_image"
        />
      ) : managerOpener === 2 ? (
        <Filemanagermain
          file={aImg}
          ratio="16/9"
          fileSetter={setAImg}
          openSetter={setManagerOpener}
          modal_id="a_image"
        />
      ) : managerOpener === 3 ? (
        <Filemanagermain
          file={missionImg}
          ratio={values.mission_dimension || "16/9"}
          fileSetter={setMissionImg}
          openSetter={setManagerOpener}
          modal_id="mission_image"
        />
      ) : managerOpener === 4 ? (
        <Filemanagermain
          file={visionImg}
          ratio={values.vision_dimension || "16/9"}
          fileSetter={setVisionImg}
          openSetter={setManagerOpener}
          modal_id="vision_image"
        />
      ) : (
        <div>
          <PageHeader
            currentpage="About"
            activepage="Pages"
            mainpage="About"
          />

          <div className="grid grid-cols-12 gap-6">
            {/* About Title & Meta Information */}
            <div className="col-span-12 xxl:col-span-12">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">About Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="about_tile"
                    value={values.about_tile}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="About Title"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Meta Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="meta_title"
                    value={values.meta_title}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Meta Title"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Meta Description</h5>
                </div>
                <div className="box-body">
                  <textarea
                    name="meta_des"
                    value={values.meta_des}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Meta Description"
                    rows="3"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 xxl:col-span-12">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">About Description</h5>
                </div>
                <div className="box-body">
                  <div style={{position: 'relative'}}>
                    <SunEditor 
                      setContents={values.a_des_html || values.a_des}
                      onChange={handleEditorChange}
                      setOptions={sunEditorOptions}
                      onImageUploadError={(errorMessage, result) => {
                        console.error('Image upload error:', errorMessage, result);
                        toast.error('Failed to upload image: ' + errorMessage);
                      }}
                      onImageUpload={(targetElement, index, state, info, remainingFilesCount) => {
                        console.log('Image uploaded successfully');
                        if (remainingFilesCount === 0) {
                          toast.success('Image uploaded successfully');
                        }
                      }}
                    />
                    <style>{`
                      .se-wrapper {
                        border: 1px solid #e9ecef !important;
                        border-radius: 0.375rem !important;
                        margin: 0 !important;
                        padding: 0 !important;
                      }
                      .se-toolbar {
                        background-color: #f8f9fa !important;
                        margin: 0 !important;
                        padding: 8px !important;
                      }
                      .se-wrapper-wysiwyg {
                        background-color: #ffffff !important;
                        padding: 15px !important;
                        margin: 0 !important;
                        min-height: 200px !important;
                        line-height: 1.5 !important;
                      }
                      .se-wrapper-wysiwyg p {
                        margin: 8px 0 !important;
                        padding: 0 !important;
                        line-height: 1.5 !important;
                      }
                      .se-resizing-bar {
                        display: none !important;
                      }
                    `}</style>
                  </div>
                  
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Breadcrumb</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="breadcrumb"
                    value={values.breadcrumb}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Breadcrumb"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Status</h5>
                </div>
                <div className="box-body">
                  <Select
                    name="status"
                    value={
                      values.status === 1
                        ? { value: 1, label: "Active" }
                        : { value: 0, label: "Inactive" }
                    }
                    onChange={(selVal) =>
                      setValues({ ...values, status: selVal.value })
                    }
                    classNamePrefix="react-select"
                    options={[
                      { value: 1, label: "Active" },
                      { value: 0, label: "Inactive" },
                    ]}
                    placeholder="Select Status"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Cover Image & About Image */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 xxl:col-span-6">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Cover Image</h5>
                </div>
                <div className="box-body">
                  <button
                    onClick={() => setManagerOpener(1)}
                    className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                  >
                    Change Cover Image <i className="ti ti-file-plus"></i>
                  </button>
                  <div className="grid grid-cols-12 gap-2 mt-3">
                    {values.cover_img && values.cover_img.length > 0 ? (
                      values.cover_img.map((pathFile, index) => (
                        <img
                          key={index}
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                          className="col-span-4 h-32 rounded object-cover border"
                          alt="Cover"
                          onError={(e) => {
                            e.target.src = '/placeholder-image.jpg';
                            console.error('Failed to load cover image:', pathFile);
                          }}
                        />
                      ))
                    ) : (
                      <div className="col-span-12 text-center text-gray-500 py-4">
                        No cover images selected
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 xxl:col-span-6">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">About Image</h5>
                </div>
                <div className="box-body">
                  <button
                    onClick={() => setManagerOpener(2)}
                    className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                  >
                    Change About Image <i className="ti ti-file-plus"></i>
                  </button>
                  <div className="grid grid-cols-12 gap-2 mt-3">
                    {values.a_img && values.a_img.length > 0 ? (
                      values.a_img.map((pathFile, index) => (
                        <img
                          key={index}
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                          className="col-span-4 h-32 rounded object-cover border"
                          alt="About"
                          onError={(e) => {
                            e.target.src = '/placeholder-image.jpg';
                            console.error('Failed to load about image:', pathFile);
                          }}
                        />
                      ))
                    ) : (
                      <div className="col-span-12 text-center text-gray-500 py-4">
                        No about images selected
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Titles */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 xxl:col-span-6">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Mission & Vision Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="mv_title"
                    value={values.mv_title}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Mission & Vision Title"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Mission Dimension</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="mission_dimension"
                    value={values.mission_dimension}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Mission Image Dimension (e.g., 16/9)"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 xxl:col-span-6">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Team Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="team_title"
                    value={values.team_title}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Team Title"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Vision Dimension</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="vision_dimension"
                    value={values.vision_dimension}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Vision Image Dimension (e.g., 16/9)"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Images */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 xxl:col-span-6">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Mission Image</h5>
                </div>
                <div className="box-body">
                  <button
                    onClick={() => setManagerOpener(3)}
                    className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                  >
                    Change Mission Image <i className="ti ti-file-plus"></i>
                  </button>
                  <div className="grid grid-cols-12 gap-2 mt-3">
                    {values.mission_image && values.mission_image.length > 0 ? (
                      values.mission_image.map((pathFile, index) => (
                        <img
                          key={index}
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                          className="col-span-4 h-32 rounded object-cover border"
                          alt="Mission"
                          onError={(e) => {
                            e.target.src = '/placeholder-image.jpg';
                            console.error('Failed to load mission image:', pathFile);
                          }}
                        />
                      ))
                    ) : (
                      <div className="col-span-12 text-center text-gray-500 py-4">
                        No mission images selected
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 xxl:col-span-6">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Vision Image</h5>
                </div>
                <div className="box-body">
                  <button
                    onClick={() => setManagerOpener(4)}
                    className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                  >
                    Change Vision Image <i className="ti ti-file-plus"></i>
                  </button>
                  <div className="grid grid-cols-12 gap-2 mt-3">
                    {values.vision_image && values.vision_image.length > 0 ? (
                      values.vision_image.map((pathFile, index) => (
                        <img
                          key={index}
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                          className="col-span-4 h-32 rounded object-cover border"
                          alt="Vision"
                          onError={(e) => {
                            e.target.src = '/placeholder-image.jpg';
                            console.error('Failed to load vision image:', pathFile);
                          }}
                        />
                      ))
                    ) : (
                      <div className="col-span-12 text-center text-gray-500 py-4">
                        No vision images selected
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12">
              <div className="box">
                <div className="box-footer bg-transparent">
                  <div className="flex items-center justify-end">
                    <button
                      onClick={handleSubmitAbout}
                      type="button"
                      className="py-2 px-3 ti-btn ti-btn-primary"
                    >
                      Update About Page
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default About;
