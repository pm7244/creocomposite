import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import Filemanagermain from "../fileManager/filemanagermain";

const EditSustainability = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [values, setValues] = useState({
    title: '',
    des: '',
    icon: [],
    status: 1
  });
  
  const [icon, setIcon] = useState([]);
  const [managerOpener, setManagerOpener] = useState(0);

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidsustainability/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.data && data.data.length > 0) {
          const sustainabilityData = data.data[0];
          
          let parsedIcon = [];
          try {
            parsedIcon = sustainabilityData.icon ? JSON.parse(sustainabilityData.icon) : [];
          } catch (e) {
            console.error("Error parsing icon JSON:", e);
          }
          
          setIcon(parsedIcon);
          setValues({
            ...sustainabilityData,
            icon: parsedIcon,
          });
        }
      })
      .catch((err) => {
        toast.error("Failed to fetch sustainability data");
        console.log(err.message);
      });
  };

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  useEffect(() => {
    setValues(prev => ({ ...prev, icon: icon }));
  }, [icon]);

  const handleValueChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const submitFetcher = () => {
    if (!values.title || !values.des) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload = {
      ...values,
      icon: JSON.stringify(values.icon),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidsustainability/${id}`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Sustainability updated successfully");
          navigate("/cms/general/sustainability");
        } else {
          toast.error("Failed to update sustainability");
        }
      })
      .catch((err) => {
        toast.error("Error updating sustainability");
        console.error(err.message);
      });
  };

  const handleSubmit = () => {
    submitFetcher();
  };

  return (
    <>
      {managerOpener === 1 ? (
        <Filemanagermain
          file={icon}
          ratio="1/1"
          fileSetter={setIcon}
          openSetter={setManagerOpener}
          modal_id="sustainability_icon"
        />
      ) : (
        <div>
          <PageHeader
            currentpage="Edit Sustainability"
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
              <button
                onClick={() => setManagerOpener(1)}
                className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
              >
                Change Icon <i className="ti ti-file-plus"></i>
              </button>
              <div className="grid grid-cols-12 gap-2 mt-3">
                {values.icon && values.icon.length > 0 ? (
                  values.icon.map((pathFile, index) => (
                    <img
                      key={index}
                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                      className="col-span-4 h-32 rounded object-cover border"
                      alt="Icon"
                      onError={(e) => {
                        e.target.src = '/placeholder-image.jpg';
                        console.error('Failed to load icon:', pathFile);
                      }}
                    />
                  ))
                ) : (
                  <div className="col-span-12 text-center text-gray-500 py-4">
                    No icons selected
                  </div>
                )}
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
              <textarea
                name="des"
                value={values.des}
                onChange={handleValueChange}
                className="ti-form-input"
                placeholder="Sustainability Description"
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
                  Update Sustainability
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

export default EditSustainability;
