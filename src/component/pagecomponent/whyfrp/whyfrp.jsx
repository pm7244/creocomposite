import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

const WhyFRP = () => {
  const [coverImg, setCoverImg] = useState([]);
  const [managerOpener, setManagerOpener] = useState(0);
  const [values, setValues] = useState({
    cover_img: [],
    breadcrumb: '',
    frp_title: '',
    table_title: '',
    meta_title: '',
    meta_des: '',
    status: 1
  });

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallweb_frp`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.data && data.data.length > 0) {
          const frpData = data.data[0];
          
          let parsedCoverImg = [];

          try {
            parsedCoverImg = frpData.cover_img ? JSON.parse(frpData.cover_img) : [];
          } catch (e) {
            console.log("Error parsing JSON fields:", e);
          }

          setCoverImg(parsedCoverImg);
          
          setValues({
            ...frpData,
            cover_img: parsedCoverImg,
          });
        }
      })
      .catch((err) => {
        toast.error("Failed to fetch FRP data");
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


  const submitFetcher = () => {
    const data = {
      ...values,
      cover_img: JSON.stringify(values.cover_img),
    };

    console.log('Submitting FRP data:', data); // Debug log

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidweb_frp/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => {
        console.log('FRP Response status:', res.status); // Debug log
        return res.json();
      })
      .then((result) => {
        console.log('FRP Response result:', result); // Debug log
        if (result.status) {
          toast.success("Why FRP Page updated Successfully");
          fetchData(); // Refresh data after update
        } else {
          toast.error(`Failed to update FRP: ${result.message || 'Unknown error'}`);
        }
      })
      .catch((err) => {
        toast.error("Error updating FRP page");
        console.error(err.message);
      });
  };

  const handleSubmitFRP = () => {
    if (!values.frp_title || !values.meta_title) {
      toast.error("Please fill all required fields");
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
            currentpage="Why FRP"
            activepage="Pages"
            mainpage="Why FRP"
          />

          <div className="grid grid-cols-12 gap-6">
            {/* FRP Title & Meta Information */}
            <div className="col-span-12 xxl:col-span-12">
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">FRP Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="frp_title"
                    value={values.frp_title}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="FRP Title"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Table Title</h5>
                </div>
                <div className="box-body">
                  <input
                    type="text"
                    name="table_title"
                    value={values.table_title}
                    onChange={handleValueChange}
                    className="ti-form-input"
                    placeholder="Table Title"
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
            </div>

            <div className="col-span-12 xxl:col-span-12">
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
                    placeholder="Select Status"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12">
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
                    {values.cover_img &&
                      values.cover_img.map((pathFile, index) => (
                        <img
                          key={index}
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                          className="col-span-4 h-32 rounded object-cover"
                          alt="Cover"
                        />
                      ))}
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
                      onClick={handleSubmitFRP}
                      type="button"
                      className="py-2 px-3 ti-btn ti-btn-primary"
                    >
                      Update Why FRP Page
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

export default WhyFRP;
