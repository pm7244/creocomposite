import React, { useState } from "react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { registerPlugin } from "react-filepond";
import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import Select from "react-select";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SunEditor from "suneditor-react";
import Filemanagermain from "../fileManager/filemanagermain";

registerPlugin(FilePondPluginImagePreview, FilePondPluginImageExifOrientation);

const Addtestimonals = () => {
  const [title, setTitle] = useState("");
  const [post, setPost] = useState("");
  const [des, setDes] = useState("");
  const [image, setImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [status, setStatus] = useState(1);

  const navigate = useNavigate();

  const SubmitData = async () => {
    const SubmitterData = {
      title: title,
      post: post,
      des: des,
      image: JSON.stringify(image),
      status: status,
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/createtestimonial`, {
        method: "POST",
        body: JSON.stringify(SubmitterData),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      console.log(data);

      toast.success("Added new data successfully");
      navigate(`/cms/pages/testimonials/`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmit = () => {
    if (!(title && post && des && image.length > 0 && status)) {
      toast.error("Please enter all fields");
      return;
    }
    SubmitData();
  };

  const handleEditorChange = (content) => {
    const plainText = content.replace(/<[^>]+>/g, "");
    setMessage(plainText);
  };

  return (
    <div>
      {managerOpener ? (
        <Filemanagermain
          file={image}
          fileSetter={setImage}
          openSetter={setManagerOpener}
          ratio={771/614}
        />
      ) : (
        <>
          <PageHeader
            currentpage="Add Testimonial"
            activepage="Pages"
            mainpage="Add Testimonial"
          />
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12">
              <div className="box !bg-transparent border-0 shadow-none">
                <div className="box-body p-0">
                  <div className="col-span-12 xl:col-span-6">
                    <div className="box">
                      <div className="box-body">
                        <div className="space-y-3">
                          <div className="space-y-2">
                            <label className="ti-form-label mb-0">Name</label>
                            <input
                              type="text"
                              className="my-auto ti-form-input"
                              placeholder="Enter Name"
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                            />
                          </div>
                             
                          <div className="space-y-2">
                            <label className="ti-form-label mb-0">Post</label>
                            <input
                              type="text"
                              className="my-auto ti-form-input"
                              placeholder="Enter Company"
                              value={post}
                              onChange={(e) => setPost(e.target.value)}
                            />
                          </div>
                          {/* <div className="space-y-2">
                            <label className="ti-form-label">Description</label>
                            <textarea
                              className="ti-form-input"
                              placeholder="Enter Description"
                              rows="3"
                              value={des}
                              onChange={(e) => setDes(e.target.value)}
                            ></textarea>
                          </div> */}
                          <label className="ti-form-label">Icon</label>
                          <div onClick={() => setManagerOpener(true)}>
                            <label className="block">
                              <span className="sr-only">Icon</span>
                              <button
                                type="button"
                                className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                              >
                                Select Image <i className="ti ti-file-plus"></i>
                              </button>
                              <div className="grid grid-cols-12 gap-x-2">
                                {image &&
                                  image.map((pathFile, i) => (
                                    <img
                                      key={i}
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                                      className="col-span-4 h-32 rounded-t-sm"
                                      alt="Selected"
                                    />
                                  ))}
                              </div>
                            </label>
                          </div>


                          <div className="space-y-2">
                            <label className="ti-form-label mb-0">
                              Description
                            </label>
                            <SunEditor
                              className="ht-250"
                              height="260"
                              name="des"
                              value="des"
                              // value={data.des || ''}
                              // onChange={handleChangeValue}
                              setOptions={{
                                buttonList: [
                                  ["undo", "redo"],
                                  ["font", "fontSize"],
                                  ["paragraphStyle", "blockquote"],
                                  [
                                    "bold",
                                    "underline",
                                    "italic",
                                    "strike",
                                    "subscript",
                                    "superscript",
                                  ],
                                  ["fontColor", "hiliteColor"],
                                  ["align", "list", "lineHeight"],
                                  ["outdent", "indent"],
                                  [
                                    "table",
                                    "horizontalRule",
                                    "link",
                                    "image",
                                    "video",
                                  ],
                                  ["preview", "print"],
                                  ["removeFormat"],
                                ],
                                defaultTag: "div",
                                minHeight: "300px",
                                showPathLabel: false,
                                attributesWhitelist: {
                                  all: "style",
                                  table:
                                    "cellpadding|width|cellspacing|height|style",
                                  tr: "valign|style",
                                  td: "styleinsert|height|style",
                                  img: "title|alt|src|style",
                                },
                              }}
                              onChange={handleEditorChange}
                            />
                          </div>
                          
        <div className="space-y-2 product-1">
                            <label className="ti-form-label mb-0">Status</label>
                            <Select
                              className="task-choice totdolist"
                              value={
                                status === 1
                                  ? { value: 1, label: "Enable" }
                                  : { value: 0, label: "Disable" }
                              }
                              classNamePrefix="react-select"
                              options={[
                                { value: 1, label: "Enable" },
                                { value: 0, label: "Disable" },
                              ]}
                              onChange={(val) => setStatus(val.value)}
                              placeholder="Status"
                            />
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="box-footer text-end border-t-0 px-0">
                  <button
                    className="ti-btn ti-btn-primary"
                    onClick={handleSubmit}
                    type="button"
                  >
                    <i className="ri-add-line"></i>Add Product
                  </button>
                  <Link to="#" className="ti-btn ti-btn-danger">
                    <i className="ri-delete-bin-line"></i>Discard Product
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Addtestimonals;
