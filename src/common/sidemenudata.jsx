import React from "react";

//Svg icons of Dashboard

const Dashboardsvg = <i className="ri-home-8-line side-menu__icon"></i>;

const WidgetsSvg = <i className="ri-apps-2-line side-menu__icon"></i>;

const ComponentsSvg = <i className="ri-inbox-line side-menu__icon"></i>;

const PagesSvg = <i className="ri-book-open-line side-menu__icon"></i>;

export const MenuItems = [
  {
    id: 1,
    menutitle: "MAIN",
    Items: [
      {
        id: 2,
        icon: Dashboardsvg,
        path: `/cms`,
        title: "Dashboards",
        type: "link",
        active: false,
        selected: false,
      },

      // {
      //   id: 15,
      //   icon: WidgetsSvg,
      //   title: "Blogs",
      //   type: "sub",
      //   active: false,
      //   selected: false,
      //   children: [
      //     {
      //       id: 101,
      //       icon: Dashboardsvg,
      //       path: `/cms/pages/blogs`,
      //       title: "Blogs",
      //       type: "link",
      //       active: false,
      //       selected: false,
      //     },
      //     {
      //       id: 102,
      //       icon: Dashboardsvg,
      //       path: `/cms/pages/blogs/category`,
      //       title: "Categories",
      //       type: "link",
      //       active: false,
      //       selected: false,
      //     },
      //   ],
      // },
     
    
    ],
  },
  {
    menutitle: "Webcontents",
    Items: [
      {
        id: 16,
        icon: ComponentsSvg,
        title: "General",
        type: "sub",
        active: false,
        selected: false,
        children: [
          {
            id: 17,
            path: `/cms/pages/store-setting`,
            type: "link",
            active: false,
            selected: false,
            title: "Store Setting",
          },
          {
            id: 18,
            path: `/cms/pages/testimonials`,
            type: "link",
            active: false,
            selected: false,
            title: "Testimonials",
          },
         
          
         
         
          {
            id: 118,
            path: `/cms/general/application`,
            title: "Application",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 119,
            path: `/cms/general/service`,
            title: "Service",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 119.5,
            path: `/cms/general/sustainability`,
            title: "Sustainability",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 120,
            path: `/cms/general/verticles`,
            title: "Verticles",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 121,
            path: `/cms/general/Whyfrp`,
            title: "Why FRP",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 122,
            path: `/cms/general/Partners`,
            title: "Partners",
            type: "link",
            active: false,
            selected: false,
          },
         
          {
            id: 123,
            path: `/cms/general/contact-form`,
            title: "Contact Form",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 124,
            path: `/cms/general/partner-form`,
            title: "Partner Form",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 125,
            path: `/cms/general/team-form`,
            title: "Team Form",
            type: "link",
            active: false,
            selected: false,
          },
         

        ],
      },
      {
        id: 86,
        icon: PagesSvg,
        title: "Pages",
        type: "sub",
        active: false,
        selected: false,
        children: [
          {
            id: 87,
            path: `/cms/pages/home`,
            title: "Home",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 90,
            path: `/cms/pages/about`,
            title: "About",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 91,
            path: `/cms/pages/sustainability`,
            title: "Sustainability",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 92,
            path: `/cms/pages/whyfrp`,
            title: "WhyFRP",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 94,
            path: `/cms/pages/services`,
            title: "Services",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 95,
            path: `/cms/pages/applications`,
            title: "Applications",
            type: "link",
            active: false,
            selected: false,
          },
            {
            id: 96,
            path: `/cms/pages/partner`,
            title: "Partner With Us",
            type: "link",
            active: false,
            selected: false,
          },
          {
            id: 97,
            path: `/cms/pages/join-team`,
            title: "Join Our Team",
            type: "link",
            active: false,
            selected: false,
          },
          // {
          //   id: 93,

          //   path: `/cms/pages/blog`,
          //   title: "Blog",
          //   type: "link",
          //   active: false,
          //   selected: false,
          // },
          {
            id: 97,

            path: `/cms/pages/contact`,
            title: "Contact",
            type: "link",
            active: false,
            selected: false,
          },
        
          
          {
            id: 114,
            path: `/cms/pages/footer`,
            title: "Footer",
            type: "link",
            active: false,
            selected: false,
          },
          
        ],
      },
    ],
  },
];
export default MenuItems;
