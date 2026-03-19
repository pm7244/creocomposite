import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { SafeText } from "../../../common/displayUtils";

const ServiceTable = () => {
  const [services, setServices] = useState();

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallservice`)
      .then((res) => res.json())
      .then((data) => setServices(data.data))
      .catch((err) => {
        console.log("Error occurred", err.message);
        toast.error("Failed to fetch services");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteClick = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this service?");
    if (confirm) {
      fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidservice/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          toast.success("Service deleted successfully");
          fetchData();
        })
        .catch((err) => {
          console.log(err.message);
          toast.error("Failed to delete service");
        });
    }
  };

  return (
    services && (
      <div className="app-container">
        <table
          id="delete-datatable"
          className="ti-custom-table ti-striped-table ti-custom-table-hover"
        >
          <thead>
            <tr className="border-b">
              <th className="w-10 text-center">ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services?.map((service) => (
              <Fragment key={service.s_id}>
                <ReadOnlyRows
                  service={service}
                  handleDeleteClick={handleDeleteClick}
                  setServices={setServices}
                />
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

const ReadOnlyRows = ({ service, handleDeleteClick, setServices }) => {
  return (
    <tr>
      <td className="text-center">{service.s_id}</td>
      <td>{service.title || ''}</td>
      <td className="p-2 w-1/3">
        <SafeText content={service.des} maxLength={80} />
      </td>
      <td>
        <span className={`ti-btn ${service.status ? 'ti-btn-soft-success' : 'ti-btn-soft-danger'} !py-1 !px-2 !text-xs`}>
          {service.status ? "Active" : "Inactive"}
        </span>
      </td>
      <td className="grid grid-cols-1 text-end font-medium">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <Link
              to={`/cms/general/service/edit/${service.s_id}`}
              className="hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-secondary"
            >
              <i className="ti ti-pencil"></i>
              <span
                className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700 hidden"
                role="tooltip"
                data-popper-placement="top"
                style={{
                  position: "fixed",
                  inset: "auto auto 0px 0px",
                  margin: "0px",
                  transform: "translate(953px, -281px)",
                }}
              >
                Edit
              </span>
            </Link>
          </div>
          <div className="hs-tooltip ti-main-tooltip">
            <button
              type="button"
              onClick={() => handleDeleteClick(service.s_id)}
              className="todo-remove hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-danger"
            >
              <i className="ti ti-trash"></i>
              <span
                className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700"
                role="tooltip"
                data-popper-placement="top"
                style={{
                  position: "fixed",
                  inset: "auto auto 0px 0px",
                  margin: "0px",
                  transform: "translate(985px, -281px)",
                }}
              >
                Delete
              </span>
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
};

export default ServiceTable;
