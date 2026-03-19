import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const WhyFRPTable = ({ searchTerm }) => {
  const [whyfrpList, setWhyfrpList] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwhyfrp`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.data) {
          setWhyfrpList(data.data);
          setFilteredData(data.data);
        }
      })
      .catch((err) => {
        console.log("Error occurred", err.message);
        toast.error("Failed to fetch Why FRP data");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = whyfrpList.filter(item =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.f_slug?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.des?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(whyfrpList);
    }
  }, [searchTerm, whyfrpList]);

  const handleDeleteClick = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this Why FRP item?");
    if (confirm) {
      fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidwhyfrp/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          toast.success("Why FRP item deleted successfully");
          fetchData();
        })
        .catch((err) => {
          console.log(err.message);
          toast.error("Failed to delete Why FRP item");
        });
    }
  };

  return (
    filteredData && (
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
            {filteredData?.map((whyfrp) => (
              <Fragment key={whyfrp.f_id}>
                <ReadOnlyRows
                  whyfrp={whyfrp}
                  handleDeleteClick={handleDeleteClick}
                />
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

const ReadOnlyRows = ({ whyfrp, handleDeleteClick }) => {
  return (
    <tr>
      <td className="text-center">{whyfrp.f_id}</td>
      <td>{whyfrp.title || ''}</td>
  
      <td className="p-2 w-1/2">
        {whyfrp.des ? (whyfrp.des.length > 80 ? whyfrp.des.slice(0, 80) + "..." : whyfrp.des) : ''}
      </td>
      <td>
        <span className={`ti-btn ${whyfrp.status ? 'ti-btn-soft-success' : 'ti-btn-soft-danger'} !py-1 !px-2 !text-xs`}>
          {whyfrp.status ? "Active" : "Inactive"}
        </span>
      </td>
      <td className="grid grid-cols-1 text-end font-medium">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <Link
              to={`/cms/general/whyfrp/edit/${whyfrp.f_id}`}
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
              onClick={() => handleDeleteClick(whyfrp.f_id)}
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

export default WhyFRPTable;