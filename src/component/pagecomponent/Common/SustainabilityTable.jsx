import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { SafeText } from "../../../common/displayUtils";

const SustainabilityTable = () => {
  const [sustainability, setSustainability] = useState();

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallsustainability`)
      .then((res) => res.json())
      .then((data) => setSustainability(data.data))
      .catch((err) => {
        console.log("Error occurred", err.message);
        toast.error("Failed to fetch sustainability data");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteClick = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this sustainability item?");
    if (confirm) {
      fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidsustainability/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          toast.success("Sustainability item deleted successfully");
          fetchData();
        })
        .catch((err) => {
          console.log(err.message);
          toast.error("Failed to delete sustainability item");
        });
    }
  };

  return (
    sustainability && (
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
              <th>Icon</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sustainability?.map((item) => (
              <Fragment key={item.id}>
                <ReadOnlyRows
                  item={item}
                  handleDeleteClick={handleDeleteClick}
                  setSustainability={setSustainability}
                />
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

const ReadOnlyRows = ({ item, handleDeleteClick, setSustainability }) => {
  return (
    <tr>
      <td className="text-center">{item.id}</td>
      <td>{item.title || ''}</td>
      <td className="p-2 w-1/3">
        <SafeText content={item.des} maxLength={60} />
      </td>
      <td>
        {(() => {
          if (!item.icon) return 'No Icon';
          
          try {
            const parsedIcon = JSON.parse(item.icon);
            if (Array.isArray(parsedIcon) && parsedIcon.length > 0) {
              // New format: array of file paths
              const iconPath = typeof parsedIcon[0] === 'string' ? parsedIcon[0] : parsedIcon[0].url || parsedIcon[0];
              return (
                <div className="flex items-center">
                  <img
                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${iconPath}`}
                    alt="Icon"
                    className="w-12 h-12 object-cover rounded border"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'inline';
                    }}
                  />
                  <span className="text-gray-500 hidden">No Icon</span>
                </div>
              );
            }
          } catch (e) {
            console.error('Error parsing icon:', e);
          }
          
          return <span className="text-gray-500">No Icon</span>;
        })()}
      </td>
      <td>
        <span className={`ti-btn ${item.status ? 'ti-btn-soft-success' : 'ti-btn-soft-danger'} !py-1 !px-2 !text-xs`}>
          {item.status ? "Active" : "Inactive"}
        </span>
      </td>
      <td className="grid grid-cols-1 text-end font-medium">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <Link
              to={`/cms/general/sustainability/edit/${item.id}`}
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
              onClick={() => handleDeleteClick(item.id)}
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

export default SustainabilityTable;
