import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

const Sustainability = () => {
  const [coverImg, setCoverImg] = useState([]);
  const [managerOpener, setManagerOpener] = useState(0);
  const [values, setValues] = useState({
    cover_img: [],
    breadcrumb: '',
    sustainability_title: '',
    sustainability_des: '',
    sustainability_lastdes: '',
    status: 1
  });

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebsustainability`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.data && data.data.length > 0) {
          const sustainabilityData = data.data[0];
          
          let parsedCoverImg = [];

          try {
            parsedCoverImg = sustainabilityData.cover_img ? JSON.parse(sustainabilityData.cover_img) : [];
          } catch (e) {
            console.log("Error parsing JSON fields:", e);
          }

          setCoverImg(parsedCoverImg);
          
          setValues({
            ...sustainabilityData,
            cover_img: parsedCoverImg,
          });
        }
      })
      .catch((err) => {
        toast.error("Failed to fetch sustainability data");
        console.log(err.message);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setValues(prev => ({ ...prev, cover_img: coverImg }));
  }, [coverImg]);

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleEditorChange = (content) => {
    setValues(prev => ({ ...prev, sustainability_des: content }));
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
    placeholder: "Enter Sustainability Description...",
    imageUploadUrl: `${import.meta.env.VITE_CMS_URL}api/upload-image`,
    imageUploadHeader: {
      'Content-Type': 'multipart/form-data'
    },
    imageUploadSizeLimit: 5000000,
    imageAccept: '.jpg,.jpeg,.png,.gif,.bmp,.webp'
  };

  const submitFetcher = () => {
    const data = {
      ...values,
      cover_img: JSON.stringify(values.cover_img),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebsustainability/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Sustainability Page updated Successfully");
        } else {
          toast.error("Failed to update sustainability page");
        }
      })
      .catch((err) => {
        toast.error("Error updating sustainability page");
        console.error(err.message);
      });
  };

  const handleSubmitSustainability = () => {
    if (!values.sustainability_title) {
      toast.error("Please fill the sustainability title");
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
      ) : (
        <div>
          <PageHeader
            currentpage="Sustainability"
            activepage="Pages"
            mainpage="Sustainability"
          />

          <div className="grid grid-cols-12 gap-6">
            {/* Sustainability Title & Description */}
            <div className="col-span-12 xxl:col-span-12">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Sustainability Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="sustainability_title"
                    value={values.sustainability_title}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Sustainability Title"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Sustainability Description</h5>
                </div>
                <div className="box-body">
                  <div style={{position: 'relative'}}>
                    <SunEditor 
                      setContents={values.sustainability_des}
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
            </div>

            <div className="col-span-12 xxl:col-span-12">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Sustainability Last Description</h5>
                </div>
                <div className="box-body">
                  <textarea
                    name="sustainability_lastdes"
                    value={values.sustainability_lastdes}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Sustainability Last Description"
                    rows="5"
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
                    value={[
                      values.status === 1
                        ? { value: 1, label: "Active" }
                        : { value: 0, label: "Inactive" },
                    ]}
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

          {/* Cover Image Section */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Cover Image</h5>
                </div>
                <div className="box-body">
                  <div>
                    <span className="sr-only">Cover Image</span>
                    <label className="block">
                      <button
                        type="button"
                        onClick={() => setManagerOpener(1)}
                        className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                      >
                        Change Cover Image <i className="ti ti-file-plus "></i>
                      </button>
                      <div className="grid grid-cols-12 gap-x-2 mt-4">
                        {values.cover_img &&
                          values.cover_img.map((pathFile, index) => {
                            return (
                              <img
                                key={index}
                                src={`${
                                  import.meta.env.VITE_CMS_URL
                                }api/transform/${pathFile}`}
                                className="col-span-4 h-32 rounded-sm object-cover"
                                alt="Cover"
                              />
                            );
                          })}
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Section */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12">
              <div className="box">
                <div className="box-footer bg-transparent">
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={handleSubmitSustainability}
                      className="py-2 px-3 ti-btn ti-btn-primary"
                    >
                      Submit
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

export default Sustainability;
