import React, { useEffect, useState } from "react";
import Select from "react-select";
import SunEditor from "suneditor-react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
// import Filemanagermain from "../fileManager/filemanagermain";
import Filemanagermain from "../fileManager/filemanagermain";
const Home = () => {
  const [values, setValues] = useState({});
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");
  const [homeVideo, setHomeVideo] = useState("");
  const [mvImage, setMvImage] = useState("");
  const [managerOpener, setManagerOpener] = useState(false);

const fetchData = () => {
  fetch(`${import.meta.env.VITE_CMS_URL}api/getallhome`)
    .then((res) => res.json())
    .then((data) => {
      const homeData = data.data[0];

      // Parse frp_image properly (optional, if needed elsewhere)
      let frpImageParsed = [];
      let frpVideoParsed = [];
      let homeVideoParsed = [];
      let mvImageParsed = [];

      try {
        frpImageParsed = JSON.parse(homeData.frp_image || "[]");
      } catch (e) {
        frpImageParsed = [];
      }

      try {
        frpVideoParsed = JSON.parse(homeData.frp_video || "[]");
      } catch (e) {
        frpVideoParsed = [];
      }

      try {
        homeVideoParsed = JSON.parse(homeData.home_video || "[]");
      } catch (e) {
        homeVideoParsed = [];
      }

      try {
        mvImageParsed = JSON.parse(homeData.mv_image || "[]");
      } catch (e) {
        mvImageParsed = [];
      }

      // Set state with home data
      setValues({
        ...homeData,
        frp_image: frpImageParsed, // or homeData.frp_image if you don't want to parse it
        frp_video: frpVideoParsed,
        home_video: homeVideoParsed,
        mv_image: mvImageParsed,
      });
    })
    .catch((err) => {
      console.log(err);
      toast.error(err.message);
    });
};


  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const SubmitFetcher = () => {
    const data = {
      ...values,
      frp_image: JSON.stringify(values.frp_image),
      frp_video: JSON.stringify(values.frp_video),
      home_video: JSON.stringify(values.home_video),
      mv_image: JSON.stringify(values.mv_image),
    };
    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidhome/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(toast.success("Home Pages updated Successfully"))
      .catch((err) => console.error(err.message));
  };

  const handleSubmitHome = () => {
    if (
      !(
        values.home_video &&
        values.mv_image &&
        values.title &&
        values.history_title &&
        values.history_des &&  
        values.mission_title &&
        values.mission_des &&
        values.vision_title &&
        values.vision_des &&
        values.Verticles_title &&
        values.Verticles_des &&
        values.Verticles_status &&
        values.frp_title &&
        values.frp_image &&
        values.frp_video &&
        values.frp_status &&
        values.service_title &&
        values.service_status &&
        values.application_title &&
        values.application_status &&
        values.testimonials_title &&
        values.testimonials_status &&
        values.partners_title &&
        values.partners_status &&
        values.blog_title &&
        values.status 
      )
    ) {
      toast.error("Please enter all field");
      return;
    }
    try {
      SubmitFetcher();
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (image) {
      setValues((prv) => (prv = { ...prv, frp_image: [...image] }));
    }
  }, [image]);

  useEffect(() => {
  if (video) {
    setValues((prev) => ({ ...prev, frp_video: [...video] }));
  }
}, [video]);

  useEffect(() => {
    if (homeVideo) {
      setValues((prev) => ({ ...prev, home_video: [...homeVideo] }));
    }
  }, [homeVideo]);

  useEffect(() => {
    if (mvImage) {
      setValues((prev) => ({ ...prev, mv_image: [...mvImage] }));
    }
  }, [mvImage]);

 return (
  values && (
    <div>
      {managerOpener === 1 ? (
        <Filemanagermain
          file={values.frp_image}
          ratio={500 / 600}
          fileSetter={setImage}
          openSetter={setManagerOpener}
        />
      ) : managerOpener === 2 ? (
        <Filemanagermain
          file={values.frp_video}
          ratio={16 / 9}
          fileSetter={setVideo}
          openSetter={setManagerOpener}
        />
      ) : managerOpener === 3 ? (
        <Filemanagermain
          file={values.home_video}
          ratio={16 / 9}
          fileSetter={setHomeVideo}
          openSetter={setManagerOpener}
        />
      ) : managerOpener === 4 ? (
        <Filemanagermain
          file={values.mv_image}
          ratio={500 / 600}
          fileSetter={setMvImage}
          openSetter={setManagerOpener}
        />
      ) : (
        <>
            <PageHeader currentpage="Home" activepage="Pages" mainpage="Home" />
            
          <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12 xxl:col-span-8">
                {/* title */}
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Title</h5>
                  </div>
                  <div className="box-body space-y-5">
                    <input
                      type="text"
                      id="input-labe1"
                      name="title"
                      value={values.title}
                      onChange={(e) => handleInputChange(e)}
                      className="ti-form-input"
                      placeholder="Home Title"
                    />
                  </div>
                </div>
               
              </div>





              {/* right hand corner */}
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

              </div>
            </div>

{/* lower */}
            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      History Title
                    </label>
                    <input
                      type="text"
                      name="history_title"
                      value={values.history_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="history title"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Mission Title
                    </label>
                    <input
                      type="text"
                      name="mission_title"
                      value={values.mission_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="mission title"
                    />
                  </div>
                </div>
              </div>
            </div>


             <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      History Description
                    </label>
                    <textarea
                      name="history_des"
                      value={values.history_des}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      className="ti-form-input"
                      placeholder="mission description"
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Mission Description
                    </label>
                    <textarea
                      name="mission_des"
                      value={values.mission_des}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      className="ti-form-input"
                      placeholder="vision description"
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Vision Title
                    </label>
                    <input
                      type="text"
                      name="vision_title"
                      value={values.vision_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="vision title"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Verticles Title
                    </label>
                    <input
                      type="text"
                      name="Verticles_title"
                      value={values.Verticles_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="verticles title"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Vision Description
                    </label>
                    <textarea
                      name="vision_des"
                      value={values.vision_des}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      className="ti-form-input"
                      placeholder="vision description"
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Verticles Description
                    </label>
                    <textarea
                      name="Verticles_des"
                      value={values.Verticles_des}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      className="ti-form-input"
                      placeholder="verticles description"
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>


          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Frp Title
                    </label>
                    <input
                      type="text"
                      name="frp_title"
                      value={values.frp_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="frp title"
                    />
                  </div>
                </div>
              </div>

            <div className="col-span-6">
              <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Verticles Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="Verticles_status"
                      value={[
                        values.Verticles_status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" },
                      ]}
                      onChange={(selVal) =>
                        setValues({ ...values, Verticles_status : selVal.value })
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
            </div>
        </div>

            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Frp Image</h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <span className="sr-only">Frp Image</span>
                      <label className="block">
                        <button
                          onClick={() => setManagerOpener(1)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Image <i className="ti ti-file-plus "></i>
                        </button>
                        <div className="grid grid-cols-12 gap-x-2">
                          {values.frp_image &&
                            values.frp_image.map((pathFile, index) => {
                              return (
                                <img
                                  key={index}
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
                
              </div>
              
              <div className="col-span-6">
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Frp Video</h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <span className="sr-only">Frp Video</span>
                      <label className="block">
                        <button
                          onClick={() => setManagerOpener(2)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Video <i className="ti ti-file-plus "></i>
                        </button>
                        <div className="grid grid-cols-12 gap-x-2">
                          {values.frp_video &&
                            values.frp_video.map((pathFile, index) => {
                              return (
                                <video
                                  key={index}
                                  controls
                                  src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                                  className="col-span-4 h-32 rounded-t-sm"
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

            {/* Home Video and MV Image Section */}
            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Home Video</h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <span className="sr-only">Home Video</span>
                      <label className="block">
                        <button
                          onClick={() => setManagerOpener(3)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Video <i className="ti ti-file-plus "></i>
                        </button>
                        <div className="grid grid-cols-12 gap-x-2">
                          {values.home_video &&
                            values.home_video.map((pathFile, index) => {
                              return (
                                <video
                                  key={index}
                                  controls
                                  src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                                  className="col-span-4 h-32 rounded-t-sm"
                                />
                              );
                            })}
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
                
              </div>
              
              <div className="col-span-6">
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">MV Image</h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <span className="sr-only">MV Image</span>
                      <label className="block">
                        <button
                          onClick={() => setManagerOpener(4)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Image <i className="ti ti-file-plus "></i>
                        </button>
                        <div className="grid grid-cols-12 gap-x-2">
                          {values.mv_image &&
                            values.mv_image.map((pathFile, index) => {
                              return (
                                <img
                                  key={index}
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
              </div>
            </div>


          <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Service Title
                    </label>
                    <input
                      type="text"
                      name="service_title"
                      value={values.service_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="service title"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Application Title
                    </label>
                    <input
                      type="text"
                      name="application_title"
                      value={values.application_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="application title"
                    />
                  </div>
                </div>
              </div>
            </div>


          <div className="grid grid-cols-12 gap-x-6">
             <div className="col-span-6">
              <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Service Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="service_status"
                      value={[
                        values.service_status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" },
                      ]}
                      onChange={(selVal) =>
                        setValues({ ...values, service_status: selVal.value })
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
            </div>

            <div className="col-span-6">
              <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Application Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="application_status"
                      value={[
                        values.application_status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" },
                      ]}
                      onChange={(selVal) =>
                        setValues({ ...values, application_status: selVal.value })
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
            </div>
        </div>




           <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Testimonials Title
                    </label>
                    <input
                      type="text"
                      name="testimonials_title"
                      value={values.testimonials_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="service title"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Partners Title
                    </label>
                    <input
                      type="text"
                      name="partners_title"
                      value={values.partners_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="application title"
                    />
                  </div>
                </div>
              </div>
            </div>


          <div className="grid grid-cols-12 gap-x-6">
             <div className="col-span-6">
              <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Testimonials Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="testimonials_status"
                      value={[
                        values.testimonials_status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" },
                      ]}
                      onChange={(selVal) =>
                        setValues({ ...values, testimonials_status : selVal.value })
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
            </div>

            <div className="col-span-6">
              <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Partners Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="partners_status"
                      value={[
                        values.partners_status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" },
                      ]}
                      onChange={(selVal) =>
                        setValues({ ...values, partners_status: selVal.value })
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
            </div>
        </div>

   {/* <div className="grid grid-cols-12 gap-x-6"> */}
              <div className="col-span-6">
                <div className="box">
                  <div className="box-body space-y-4">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Blog Title
                    </label>
                    <input
                      type="text"
                      name="blog_title"
                      value={values.blog_title}
                      onChange={(e) => {
                        handleInputChange(e);
                      }}
                      id="input-label1"
                      className="ti-form-input"
                      placeholder="service title"
                    />
                  </div>
                </div>
              </div>
            {/* </div> */}

            {/* Submit Button */}
            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12">
                <div className="box">
                  <div className="box-footer bg-transparent">
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        onClick={handleSubmitHome}
                        className="py-2 px-3 ti-btn ti-btn-primary"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            
            {/* <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12">
                <div className="box">
                  <div className="box-header">
                    {" "}
                    <h5 className="box-title">Description</h5>
                  </div>
                  <div className="box-body">
                    <SunEditor
                      setContents={values.description}
                      onChange={(e) =>
                        setValues((prv) => (prv = { ...prv, description: e }))
                      }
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
                          ["table", "horizontalRule", "link", "image", "video"],
                          ["preview", "print"],
                          ["removeFormat"],
                        ],
                        defaultTag: "div",
                        minHeight: "300px",
                        showPathLabel: false,
                        attributesWhitelist: {
                          all: "style",
                          table: "cellpadding|width|cellspacing|height|style",
                          tr: "valign|style",
                          td: "styleinsert|height|style",
                          img: "title|alt|src|style",
                        },
                      }}
                    />
                  </div>
                  <div className="box">
                    <div className="box-footer bg-transparent">
                      <div className="flex items-center justify-end">
                        <button
                          type="button"
                          onClick={handleSubmitHome}
                          className="py-2 px-3 ti-btn ti-btn-primary"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </>
        )}
      </div>
    )
  );
};

export default Home;