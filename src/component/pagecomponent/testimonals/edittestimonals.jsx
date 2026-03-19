import React, { useState, useEffect } from "react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Select from "react-select";
import { registerPlugin } from "react-filepond";
import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SunEditor from "suneditor-react";
import Filemanagermain from "../fileManager/filemanagermain";
import { stripHtmlTags } from "../../../common/textUtils";

registerPlugin(FilePondPluginImagePreview, FilePondPluginImageExifOrientation);

const EditTestimonals = () => {
  const [data, setData] = useState({});
  const [image, setImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidtestimonial/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const coreData = data.data[0];
        setImage(JSON.parse(coreData.image || '[]'));
        setData(coreData);
      })
      .catch((err) => toast.error(err.message));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChangeValue = (e) => {
    const { title, value } = e.target;
    setData({ ...data, [title]: value });
  };

  const handleDescriptionChange = (content) => {
    setData({ ...data, des: content });
  };

  const SubmitData = () => {
    const SubmitterData = {
      ...data,
      des: stripHtmlTags(data.des),
      image: JSON.stringify(image),
    };
    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidtestimonial/${id}`, {
      method: "PUT",
      body: JSON.stringify(SubmitterData),
      headers: { "Content-Type": "application/json" },
    })
      .then(() => {
        toast.success("Testimonial Updated Successfully");
        navigate(`/cms/pages/testimonials`);
      })
      .catch((err) => toast.error(err.message));
  };

  const handleSubmit = () => {
    if (!(data.title && data.post && data.des && data.image)) {
      toast.error("Please enter all fields");
      return;
    }
    try {
      SubmitData();
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    if ((image )) {
      setData((prv) => (prv = { ...prv, image: [...image] }));
      
    }
  }, [image ]);

  return (
    data && (
      <div>
        {managerOpener === 1 ? (
          <Filemanagermain
            file={image}
            fileSetter={setImage}
            openSetter={setManagerOpener}
            ratio={25 / 25}
          />
        ) : (
          <>
            <PageHeader
              currentpage="Edit Testimonial"
              activepage="Pages"
              mainpage="Edit Testimonial"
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
                              <label className="ti-form-label mb-0">
                                <span className="text-red-500">*</span>Name
                              </label>
                              <input
                                type="text"
                                className="my-auto ti-form-input"
                                value={data.title || ''}
                                name="title"
                                onChange={handleChangeValue}
                              />
                            </div>

                            {/* <div className="space-y-2">
                              <label className="ti-form-label">Description</label>
                              <textarea
                                className="ti-form-input h-24"
                                rows="2"
                                value={data.des || ''}
                                name="des"
                                onChange={handleChangeValue}
                              ></textarea>
                              <label className="ti-form-label mt-1 text-sm font-normal opacity-70 text-gray-500 dark:text-white/70 mb-0"></label>
                            </div> */}



                            <div className="space-y-2">
                              <label className="ti-form-label mb-0">
                                Post
                              </label>
                              <input
                                type="text"
                                className="my-auto ti-form-input"
                                value={data.post || ''}
                                name="post"
                                onChange={handleChangeValue}
                              />
                            </div>

                            {/* <div className="space-y-2">
                              <label className="ti-form-label mb-0">
                              Designation
                              </label>
                              <input
                                type="text"
                                className="my-auto ti-form-input"
                                value={data.designation }
                                name="designation"
                                onChange={handleChangeValue}
                              />
                            </div> */}

                            



                            <label className="ti-form-label">Image</label>
                            <div onClick={() => setManagerOpener(1)}>
                              <label className="block">
                                <span className="sr-only">Image</span>
                                <button
                                  type="button"
                                  className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                                >
                                  Select Image <i className="ti ti-file-plus"></i>
                                </button>
                                <div className="grid grid-cols-12 gap-x-2">
                                  {image.map((pathFile, i) => (
                                    <img
                                      key={i}
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                                      className="col-span-4 h-32 rounded-t-sm"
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
                              setContents={data.des || ''}
                              onChange={handleDescriptionChange}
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
                            />
                          </div>
                        

                            <div className="col-span-12 lg:col-span-6">
                              <div className="space-y-2 product-1">
                                <label className="ti-form-label mb-0">Status</label>
                                <Select
                                  className="task-choice totdolist"
                                  value={[
                                    data.status === 1
                                      ? { value: 1, label: "Enable" }
                                      : { value: 0, label: "Disable" },
                                  ]}
                                  classNamePrefix="react-select"
                                  options={[
                                    { value: 1, label: "Enable" },
                                    { value: 0, label: "Disable" },
                                  ]}
                                  onChange={(val) =>
                                    setData((prv) => ({
                                      ...prv,
                                      status: val.value,
                                    }))
                                  }
                                  placeholder="Status"
                                />
                              </div>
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
                      <i className="ri-add-line"></i>Add Changes
                    </button>
                    <Link to="#" className="ti-btn ti-btn-danger">
                      <i className="ri-delete-bin-line"></i>Discard Changes
                    </Link>

                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    )
  );
};

export default EditTestimonals;
