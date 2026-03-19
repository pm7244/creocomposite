import React, { useEffect, useState } from "react";
import Select from "react-select";
import SunEditor from "suneditor-react";
import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

// registerPlugin(FilePondPluginImagePreview, FilePondPluginImageExifOrientation);

const Blog = () => {
  const [file, setFile] = useState([]);
  const [author_photo, setImage] = useState("");
  const [managerOpener, setManagerOpener] = useState(false);

const initialState = {
  title: "",
  author_name: "",
  author_photo: [],
  des: "",
  tag: "",
  slug: "",
  status: 1,
  display_date: new Date().toISOString().split("T")[0],
};


const [values, setValues] = useState(initialState);


  // const fetchData = () => {
  //   fetch(`${import.meta.env.VITE_CMS_URL}api/getallblog`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       const rawUrl = JSON.parse(data.data[0].author_photo);
  //       setFile(rawUrl);
  //       setValues({ ...data.data[0], author_photo: rawUrl });
  //     })
  //     .catch((err) => toast.error(err.message));

  // };

  const fetchData = () => {
  fetch(`${import.meta.env.VITE_CMS_URL}api/getallblog`)
    .then((res) => res.json())
    .then((data) => {
      let rawUrl;
      try {
        const parsed = JSON.parse(data.data[0].author_photo);
        rawUrl = Array.isArray(parsed) ? parsed : [parsed];
      } catch (e) {
        rawUrl = [data.data[0].author_photo];
      }
      setFile(rawUrl);
      setValues({ ...data.data[0], author_photo: rawUrl });
    })
    .catch((err) => toast.error(err.message));
};

// const [formData, setFormData] = useState({
//   date: new Date().toISOString().split("T")[0], 
// });

 const handleInputChange = (e) => {
  const { name, value } = e.target;
  setValues((prev) => ({ ...prev, [name]: value }));
};


  const handleBlogSubmit = () => {
    if (
      !(
        values.title &&
        values.author_name &&
        values.author_photo &&
        values.des &&
        values.tag &&
        values.slug &&
        values.status &&
        values.display_date
      )
    ) {
      toast.error("Please Fill all the fields!");
      return;
    }
    const data = { ...values, author_photo: JSON.stringify(values.author_photo) };
    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidblog/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(toast.success("Blog Page updated succesfully"))
      .catch((err) => toast.error(err.message));
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setValues((prv) => (prv = { ...prv, author_photos: author_photo }));
  }, [author_photo]);
  useEffect(() => {
    setValues((prv) => (prv = { ...prv, author_photo: file }));
  }, [file]);

  return (
    values && (
      <>
        {managerOpener ? (
          <Filemanagermain
            file={author_photo}
            ratio={771/614}
            fileSetter={setFile}
            openSetter={setManagerOpener}
          />
        ) : (
          <div>
            <PageHeader
              currentpage="Blog Us"
              activepage="Pages"
              mainpage="Blog Us"
            />
            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12 xxl:col-span-8">
                <div className="box">
                  <div className="box-body space-y-5">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Blog Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={values.title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="Blog Title"
                    />
                  </div>
                </div>

                <div className="box">
                  <div className="box-body space-y-5">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      name="author_name"
                      value={values.author_name}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="Author Name"
                    />
                  </div>
                </div>

                {/* <div className="box">
                  <div className="box-body space-y-5">
                      
                  </div>
                </div> */}


                   <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Image</h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <span className="sr-only">Upload Image</span>
                      <label className="block">
                        <button
                          onClick={() => setManagerOpener(1)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Image <i className="ti ti-file-plus "></i>
                        </button>
                        <div className="grid grid-cols-12 gap-x-2">
                          {values.author_photo &&
                            values.author_photo.map((pathFile) => {
                              return (
                                <img
                                  src={`${
                                    import.meta.env.VITE_CMS_URL
                                  }api/transform/${pathFile}`}
                                  className="col-span-4 h-32 rounded-t-sm"
                                />
                              );
                            })}
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Description
                    </label>
                    <textarea
                      name="des"
                      value={values.des}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      rows={4}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="description"
                    />
                  </div>
                </div>


                <div className="grid grid-cols-12">
                  <div className="col-span-12 xxl:col-span-6"></div>
                  <div className="col-span-12 xxl:col-span-6"></div>
                </div>
              </div>

              <div className="col-span-12 xxl:col-span-4">
                 {/* status */}
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="status"
                      value={[
                        values.status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" },
                      ]}
                      onChange={(selVal) =>
                        setValues({ ...values, status: selVal.value })
                      }
                      classNamePrefix="react-select"
                      options={[
                        { value: 1, label: "Enable" },
                        { value: 0, label: "Disable" },
                      ]}
                      placeholder="Open this select menu"
                    />
                  </div>
                </div>

                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Slug
                    </label>
                    <input
                      type="text"
                      name="slug"
                      value={values.slug}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="slug"
                    />
                  </div>
                </div>

                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Tag
                    </label>
                    <input
                      type="text"
                      name="tag"
                      value={values.tag}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="tag"
                    />
                  </div>
                </div>

                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="display_date" className="ti-form-label">
                      Display Date
                    </label>
                    <input
                    type="date"
                    name="display_date"
                    value={values.display_date}
                    onChange={handleInputChange}
                  />

                  </div>
                </div>

              </div>
            </div>

            {/* <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12">
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title"> Cover Url </h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <span className="sr-only">Cover Url</span>
                      <label className="block">
                        <button
                          type="button"
                          onClick={() => setManagerOpener(1)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Image <i className="ti ti-file-plus "></i>
                        </button>
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${
                            values.cover_url
                          }`}
                          className="box-img-top h-96 w-full
                       rounded-t-sm"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-12"></div>
            </div> */}

            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12">
                <div className="box">
                  <div className="box-footer bg-transparent">
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        onClick={handleBlogSubmit}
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
    )
  );
};
export default Blog;
