import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

const JoinTeam = () => {
  const [coverImg, setCoverImg] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [values, setValues] = useState({
    cover_img: "",
    breadcrumb: "",
    team_title: "",
    team_des: "",
    meta_title: "",
    meta_des: "",
    whywork_title: "",
    status: 1,
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebteam`);
      const data = await response.json();
      
      if (data.status && data.data.length > 0) {
        const teamData = data.data[0];
        setValues(teamData);
        
        // Handle cover image
        if (teamData.cover_img) {
          try {
            const coverImages = JSON.parse(teamData.cover_img);
            setCoverImg(Array.isArray(coverImages) ? coverImages : [coverImages]);
          } catch (e) {
            setCoverImg([teamData.cover_img]);
          }
        }
      }
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch team data");
      setLoading(false);
    }
  };

  const getSelectedImages = (data) => {
    setCoverImg(data);
    setValues(prev => ({ ...prev, cover_img: JSON.stringify(data) }));
  };

  const openFileManager = () => {
    setManagerOpener(true);
  };

  const handleSubmitTeam = async () => {
    if (!values.breadcrumb || !values.meta_title) {
      toast.error("Please fill all required fields!");
      return;
    }

    try {
      const submitData = {
        ...values,
        cover_img: JSON.stringify(coverImg),
      };

      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/updatebyidwebteam/1`,
        {
          method: "PUT",
          headers: { "Content-type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );

      const result = await response.json();
      if (result.status) {
        toast.success("Join Our Team page updated successfully!");
      } else {
        toast.error("Failed to update join our team page");
      }
    } catch (error) {
      toast.error("Error updating join our team page");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (managerOpener) {
    return (
      <Filemanagermain
        ratio={1.56}
        file={coverImg}
        fileSetter={getSelectedImages}
        openSetter={setManagerOpener}
      />
    );
  }

  return (
    <div>
      <PageHeader
        currentpage="Join Our Team"
        activepage="Pages"
        mainpage="Join Our Team"
      />

      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Join Our Team Page Details</h5>
            </div>
            <div className="box-body">
              <div className="grid grid-cols-12 gap-4">
                {/* Cover Image */}
                <div className="col-span-12 lg:col-span-6">
                  <label className="ti-form-label">Cover Image</label>
                  <div onClick={openFileManager} className="cursor-pointer">
                    {coverImg.length > 0 ? (
                      <div>
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-primary w-full mb-2"
                        >
                          Change Cover Image ({coverImg.length} selected)
                        </button>
                        <div className="grid grid-cols-2 gap-2">
                          {coverImg.slice(0, 4).map((img, i) => (
                            <img
                              key={i}
                              src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                              className="h-20 w-full object-cover rounded"
                              alt="Cover"
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-full border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg
                            className="w-8 h-8 mb-4 text-gray-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 16"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                            />
                          </svg>
                          <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">Click to upload</span>
                          </p>
                          <p className="text-xs text-gray-500">
                            SVG, PNG, JPG or GIF
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Breadcrumb */}
                <div className="col-span-12 lg:col-span-6">
                  <label className="ti-form-label">Breadcrumb</label>
                  <input
                    type="text"
                    value={values.breadcrumb}
                    onChange={(e) =>
                      setValues({ ...values, breadcrumb: e.target.value })
                    }
                    className="ti-form-input"
                    placeholder="Enter breadcrumb text"
                  />
                </div>

                {/* Team Title */}
                <div className="col-span-12">
                  <label className="ti-form-label">Team Title</label>
                  <input
                    type="text"
                    value={values.team_title}
                    onChange={(e) =>
                      setValues({ ...values, team_title: e.target.value })
                    }
                    className="ti-form-input"
                    placeholder="Enter team title"
                  />
                </div>

                {/* Team Description */}
                <div className="col-span-12">
                  <label className="ti-form-label">Team Description</label>
                  <textarea
                    value={values.team_des}
                    onChange={(e) =>
                      setValues({ ...values, team_des: e.target.value })
                    }
                    className="ti-form-input"
                    placeholder="Enter team description"
                    rows="4"
                  />
                </div>

                {/* Why Work With Us */}
                <div className="col-span-12">
                  <label className="ti-form-label">Why Work With Us</label>
                  <input
                    type="text"
                    value={values.whywork_title}
                    onChange={(e) =>
                      setValues({ ...values, whywork_title: e.target.value })
                    }
                    className="ti-form-input"
                    placeholder="Enter why work with us"
                  />
                </div>

                {/* Meta Title */}
                <div className="col-span-12 lg:col-span-6">
                  <label className="ti-form-label">Meta Title</label>
                  <input
                    type="text"
                    value={values.meta_title}
                    onChange={(e) =>
                      setValues({ ...values, meta_title: e.target.value })
                    }
                    className="ti-form-input"
                    placeholder="Enter meta title"
                  />
                </div>

                {/* Meta Description */}
                <div className="col-span-12 lg:col-span-6">
                  <label className="ti-form-label">Meta Description</label>
                  <input
                    type="text"
                    value={values.meta_des}
                    onChange={(e) =>
                      setValues({ ...values, meta_des: e.target.value })
                    }
                    className="ti-form-input"
                    placeholder="Enter meta description"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Join Our Team Page Status</h5>
            </div>
            <div className="box-body">
              <Select
                name="team_status"
                value={
                  values.status === 1
                    ? { value: 1, label: "Enable" }
                    : { value: 0, label: "Disable" }
                }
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

        {/* Submit Button */}
        <div className="col-span-12">
          <div className="box">
            <div className="box-footer bg-transparent">
              <div className="flex items-center justify-end">
                <button
                  onClick={handleSubmitTeam}
                  type="button"
                  className="py-2 px-3 ti-btn ti-btn-primary"
                >
                  Update Join Our Team Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinTeam;
