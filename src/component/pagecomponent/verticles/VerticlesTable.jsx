import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const VerticlesTable = () => {
  const [verticles, setVerticles] = useState();

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebverticles`)
      .then((res) => res.json())
      .then((data) => setVerticles(data.data))
      .catch((err) => {
        console.error("Error fetching verticles:", err);
        toast.error("Failed to fetch verticles");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteClick = (id) => {
    const confirm = window.confirm("Are you sure want to delete");
    if (confirm) {
      fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidwebverticles/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          toast.success("Deleted Verticle successfully");
          fetchData();
        })
        .catch((err) => {
          console.error("Delete error:", err);
          toast.error("Failed to delete verticle");
        });
    }
  };

  return (
    verticles && (
      <div className="app-container overflow-x-auto">
        <table
          id="delete-datatable"
          className="ti-custom-table ti-striped-table ti-custom-table-hover table-fixed w-full"
        >
          <thead>
            <tr className="border-b">
              <th className="w-16 text-center">ID</th>
              <th className="w-40">Name</th>
              <th className="w-80">Short Description</th>
              <th className="w-24 text-center">Sort Order</th>
              <th className="w-24 text-center">Status</th>
              <th className="w-32 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {verticles?.map((verticle) => (
              <Fragment key={verticle.id}>
                <ReadOnlyRows
                  verticle={verticle}
                  handleDeleteClick={handleDeleteClick}
                  setVerticles={setVerticles}
                />
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

const ReadOnlyRows = ({ verticle, handleDeleteClick, setVerticles }) => {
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
      <td className="text-center align-top py-3">{verticle.id}</td>
      <td className="align-top py-3">
        <div className="break-words">{verticle.name}</div>
      </td>
      <td className="align-top py-3 max-w-0 w-80">
        <div className="text-sm leading-relaxed overflow-hidden text-ellipsis">
          {verticle.short_des ? (
            <div 
              className="break-words overflow-hidden text-ellipsis line-clamp-3"
              title={verticle.short_des}
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                wordBreak: 'break-word'
              }}
            >
              {verticle.short_des}
            </div>
          ) : (
            <span className="text-gray-400">No description</span>
          )}
        </div>
      </td>
      <td className="text-center align-top py-3">{verticle.sort_order}</td>
      <td className="text-center align-top py-3">{getStatusText(verticle.status)}</td>
      <td className="text-center align-top py-3">
        <div className="flex justify-center gap-2">
          <div className="hs-tooltip ti-main-tooltip">
            <Link
              to={`/cms/general/verticles/edit/${verticle.id}`}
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
              onClick={() => handleDeleteClick(verticle.id)}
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

export default VerticlesTable;
