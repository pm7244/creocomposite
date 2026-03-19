import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import Filemanagermain from "../fileManager/filemanagermain";

const Footer = () => {
  const [files, setFiles] = useState([]);
  const [managerOpener, setManagerOpener] = useState(0);
  const [values, setValues] = useState();

  const fetchData = () => {
    console.log('Fetching footer data...');
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallfooter`)
      .then((res) => res.json())
      .then((data) => {
        console.log('Raw API response:', data);
        if (data.status && data.data && data.data.length > 0) {
          const footerData = data.data[0];
          let parsedLogo = [];
          
          try {
            parsedLogo = footerData.footer_logo ? JSON.parse(footerData.footer_logo) : [];
          } catch (e) {
            console.error("Error parsing footer logo:", e);
          }
          
          setFiles(parsedLogo);
          const finalValues = { 
            ...footerData, 
            footer_logo: parsedLogo 
          };
          console.log('Setting values:', finalValues);
          setValues(finalValues);
        }
      })
      .catch((err) => {
        toast.error("Failed to fetch footer data");
        console.error('Fetch error:', err.message);
      });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log('Input changed:', name, value);
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleBlogSubmit = () => {
    console.log('Submitting footer data:', values);
    
    if (!values.footer_description || !values.footer_description.trim()) {
      toast.error("Please enter footer description!");
      return;
    }
    
    if (!values.footer_logo || values.footer_logo.length === 0) {
      toast.error("Please select a footer logo!");
      return;
    }
    
    if (values.status === undefined || values.status === null) {
      toast.error("Please select status!");
      return;
    }
    
    const submitData = {
      ...values,
      footer_logo: JSON.stringify(values.footer_logo),
    };
    
    console.log('Submitting to API:', submitData);
    
    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidfooter/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(submitData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((result) => {
        console.log('API Response:', result);
        if (result.status) {
          toast.success("Footer updated successfully");
          fetchData(); // Refresh data
        } else {
          toast.error(result.message || "Failed to update footer");
        }
      })
      .catch((err) => {
        toast.error("Error updating footer");
        console.error('Submit error:', err.message);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setValues(prev => ({ ...prev, footer_logo: files }));
  }, [files]);

  return (
    values && (
      <>
        {managerOpener === 1 ? (
          <Filemanagermain
            file={files}
            ratio="1/1"
            fileSetter={setFiles}
            openSetter={setManagerOpener}
            modal_id="footer_logo"
          />
        ) : (
          <div>
            <PageHeader
              currentpage="Footer"
              activepage="Pages"
              mainpage="Footer"
            />
            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12 xxl:col-span-12">
                <div className="box">
                  <div className="box-body space-y-5">
                    <label htmlFor="input-label1" className="ti-form-label">
                      Footer Description
                    </label>
                    <textarea
                      name="footer_description"
                      value={values.footer_description || ''}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      rows="6"
                      placeholder="Enter footer description..."
                    ></textarea>
                  </div>
                </div>

           
              </div>
              <div className="col-span-12 xxl:col-span-12">
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Status</h5>
                  </div>
                  <div className="box-body">
                    <Select
                      name="status"
                      value={
                        values.status === 1
                          ? { value: 1, label: "Enable" }
                          : { value: 0, label: "Disable" }
                      }
                      onChange={(selectedOption) => {
                        setValues(prev => ({ ...prev, status: selectedOption.value }));
                      }}
                      classNamePrefix="react-select"
                      options={[
                        { value: 1, label: "Enable" },
                        { value: 0, label: "Disable" },
                      ]}
                      placeholder="Select Status"
                    />
                  </div>
                </div>
                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Footer Logo</h5>
                  </div>
                  <div className="box-body">
                    <div>
                      <label className="block">
                        <button
                          type="button"
                          onClick={() => setManagerOpener(1)}
                          className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                        >
                          Change Footer Logo <i className="ti ti-file-plus "></i>
                        </button>
                        <div className="grid grid-cols-12 gap-2 mt-3">
                          {values.footer_logo && values.footer_logo.length > 0 ? (
                            values.footer_logo.map((pathFile, index) => (
                              <img
                                key={index}
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${pathFile}`}
                                className="col-span-4 h-32 rounded object-cover border"
                                alt="Footer Logo"
                                onError={(e) => {
                                  e.target.src = '/placeholder-image.jpg';
                                  console.error('Failed to load footer logo:', pathFile);
                                }}
                              />
                            ))
                          ) : (
                            <div className="col-span-12 text-center text-gray-500 py-4">
                              No footer logo selected
                            </div>
                          )}
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
export default Footer;
