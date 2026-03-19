import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

const AddSustainability = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    title: '',
    des: '',
    status: 1
  });
  
  const [icon, setIcon] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  const openFileManager = () => {
    setManagerOpener(true);
  };

  const getFileManagerProps = () => {
    return { file: icon, fileSetter: setIcon };
  };

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleEditorChange = (content) => {
    setValues(prev => ({ ...prev, des: content }));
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
    if (!values.title || !values.des) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload = {
      ...values,
      icon: JSON.stringify(icon),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/createsustainability`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Sustainability created successfully");
          navigate("/cms/general/sustainability");
        } else {
          toast.error("Failed to create sustainability");
        }
      })
      .catch((err) => {
        toast.error("Error creating sustainability");
        console.error(err.message);
      });
  };

  const handleSubmit = () => {
    submitFetcher();
  };

  return (
    <div>
      <PageHeader
        currentpage="Add Sustainability"
        activepage="General"
        mainpage="Sustainability"
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xxl:col-span-6">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Sustainability Title</h5>
            </div>
            <div className="box-body">
              <input
                type="text"
                name="title"
                value={values.title}
                onChange={handleValueChange}
                className="ti-form-input"
                placeholder="Sustainability Title"
              />
            </div>
          </div>

          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Icon</h5>
            </div>
            <div className="box-body">
              <div className="grid grid-cols-12 gap-x-2">
                <div className="col-span-12 lg:col-span-4">
                  <button
                    onClick={openFileManager}
                    type="button"
                    className="ti-btn rounded-sm ti-btn-outline ti-btn-outline-primary"
                  >
                    Choose Icon <i className="ti ti-file-plus "></i>
                  </button>
                  {icon.length > 0 && (
                    <div className="box p-2 mt-2">
                      <div className="box-body">
                        <img
                          src={icon[0]?.url || ''}
                          className="avatar avatar-xl ring-0 rounded-sm"
                          alt="Selected icon"
                        />
                        <div className="mt-2">
                          <h6 className="text-base font-semibold">
                            {icon[0]?.name || 'Selected Icon'}
                          </h6>
                          <button
                            onClick={() => setIcon([])}
                            type="button"
                            className="ti-btn ti-btn-sm ti-btn-danger mt-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 xxl:col-span-6">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Description</h5>
            </div>
            <div className="box-body">
              <div style={{position: 'relative'}}>
                <SunEditor 
                  setContents={values.des}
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

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-footer bg-transparent">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => navigate("/cms/general/sustainability")}
                  className="py-2 px-3 ti-btn ti-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="py-2 px-3 ti-btn ti-btn-primary"
                >
                  Create Sustainability
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {managerOpener && (
        <Filemanagermain
          file={getFileManagerProps().file}
          fileSetter={getFileManagerProps().fileSetter}
          openSetter={setManagerOpener}
        />
      )}
    </div>
  );
};

export default AddSustainability;
