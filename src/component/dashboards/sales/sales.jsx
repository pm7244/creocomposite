import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { connect } from "react-redux";

const Sales = ({ local_varaiable }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="p-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-500 rounded-lg p-8 text-white mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome to Creo CMS</h1>
            <p className="text-blue-100 text-lg mb-4">
              Manage your website content efficiently with our comprehensive dashboard
            </p>
            <div className="flex items-center space-x-6 text-blue-100">
              <div className="flex items-center">
                <i className="ri-calendar-line mr-2"></i>
                <span>{formatDate(currentTime)}</span>
              </div>
              <div className="flex items-center">
                <i className="ri-time-line mr-2"></i>
                <span>{formatTime(currentTime)}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 transition-all duration-300 px-4 py-2 rounded-lg">
              <i className="ri-star-line text-2xl"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Content Management Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Content Management</h2>
            <p className="text-gray-600 dark:text-gray-400">Organize and manage your website content</p>
          </div>
        </div>

        {/* Manage Pages Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="bg-blue-500 p-3 rounded-lg mr-4">
                <i className="ri-pages-line text-white text-xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Manage Pages</h3>
                <p className="text-gray-600 dark:text-gray-400">Manage manage pages</p>
              </div>
            </div>
          </div>

          {/* Page Links */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link 
                to="/cms/pages/home" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-home-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Home Page</div>
                  <div className="text-sm text-gray-500">Manage homepage content</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/about" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-information-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">About Page</div>
                  <div className="text-sm text-gray-500">Edit about us page</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/services" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-service-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Service Page</div>
                  <div className="text-sm text-gray-500">Manage services content</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/contact" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-phone-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Contact Page</div>
                  <div className="text-sm text-gray-500">Update contact information</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/partner" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-team-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Partner Page</div>
                  <div className="text-sm text-gray-500">Manage partner content</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/join-team" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-user-add-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Join Team Page</div>
                  <div className="text-sm text-gray-500">Manage career content</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/blog" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-article-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Blog Page</div>
                  <div className="text-sm text-gray-500">Manage blog content</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>

              <Link 
                to="/cms/pages/sustainability" 
                className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
              >
                <i className="ri-leaf-line text-gray-600 dark:text-gray-300 group-hover:text-blue-600 mr-3"></i>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">Sustainability</div>
                  <div className="text-sm text-gray-500">Environmental content</div>
                </div>
                <i className="ri-arrow-right-s-line ml-auto text-gray-400 group-hover:text-blue-600"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

    

      {/* Quick Stats */}
    
    </div>
  );
};

const mapStateToProps = (state) => ({
  local_varaiable: state,
});

export default connect(mapStateToProps, {})(Sales);
