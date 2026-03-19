import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const WhyFrpTable = () => {
  const [whyfrps, setWhyfrps] = useState();

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwhyfrp`)
      .then((res) => res.json())
      .then((data) => setWhyfrps(data.data))
      .catch((err) => {
        console.error("Error fetching why frps:", err);
        toast.error("Failed to fetch FRP items");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteClick = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this FRP item?");
    if (confirm) {
      fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidwhyfrp/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          toast.success("FRP item deleted successfully");
          fetchData();
        })
        .catch((err) => {
          console.error("Delete error:", err);
          toast.error("Failed to delete FRP item");
        });
    }
  };

  return (
    whyfrps && (
      <div className="app-container overflow-x-auto">
        <table
          id="delete-datatable"
          className="ti-custom-table ti-striped-table ti-custom-table-hover table-fixed w-full"
        >
          <thead>
            <tr className="border-b">
              <th className="w-16 text-center">ID</th>
              <th className="w-40">Title</th>
              <th className="w-80">Description</th>
              <th className="w-32">Slug</th>
              <th className="w-24 text-center">Status</th>
              <th className="w-32 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {whyfrps?.map((whyfrp) => (
              <Fragment key={whyfrp.f_id}>
                <ReadOnlyRows
                  whyfrp={whyfrp}
                  handleDeleteClick={handleDeleteClick}
                  setWhyfrps={setWhyfrps}
                />
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

const ReadOnlyRows = ({ whyfrp, handleDeleteClick, setWhyfrps }) => {
  const getStatusText = (status) => {
    switch (status) {
      case 1:
        return <span className="text-green-500">Active</span>;
      case 0:
        return <span className="text-yellow-500">Inactive</span>;
      case -1:
        return <span className="text-red-500">Deleted</span>;
      default:
        return <span className="text-gray-500">Unknown</span>;
    }
  };

  return (
    <tr>
      <td className="text-center align-top py-3">{whyfrp.f_id}</td>
      <td className="align-top py-3">
        <div className="break-words">{whyfrp.title}</div>
      </td>
      <td className="align-top py-3 max-w-0 w-80">
        <div className="text-sm leading-relaxed overflow-hidden text-ellipsis">
          {whyfrp.des ? (
            <div 
              className="break-words overflow-hidden text-ellipsis line-clamp-3"
              title={whyfrp.des}
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                wordBreak: 'break-word'
              }}
            >
              {whyfrp.des}
            </div>
          ) : (
            <span className="text-gray-400">No description</span>
          )}
        </div>
      </td>
      <td className="align-top py-3">
        <div className="break-words text-sm text-blue-600">{whyfrp.f_slug}</div>
      </td>
      <td className="text-center align-top py-3">{getStatusText(whyfrp.status)}</td>
      <td className="text-center align-top py-3">
        <div className="flex justify-center gap-2">
          <div className="hs-tooltip ti-main-tooltip">
            <Link
              to={`/cms/general/whyfrp/edit/${whyfrp.f_id}`}
              className="hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-secondary"
            >
              <i className="ti ti-pencil"></i>
              <span
                className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700 hidden"
                role="tooltip"
              >
                Edit
              </span>
            </Link>
          </div>
          <div className="hs-tooltip ti-main-tooltip">
            <button
              type="button"
              onClick={() => handleDeleteClick(whyfrp.f_id)}
              className="todo-remove hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-danger"
            >
              <i className="ti ti-trash"></i>
              <span
                className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700"
                role="tooltip"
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

export default WhyFrpTable;
