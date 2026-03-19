const express = require("express");
const router = express.Router();

const middleware = require("../middleware/auth.js");
const filemanager = require("../controller/filemanager.js");

// const jobapplicant = require("../controller/applicant.js");

const blog_category = require("../controller/blog_category.js");
const buyer = require("../controller/buyer.js");


const testimonial = require("../controller/testimonial.js");
const enquiries = require("../controller/enquiries.js");
const fact_figire = require("../controller/factfigure.js");
const job = require("../controller/job.js");
const management = require("../controller/management.js");
const social = require("../controller/social.js");
const project = require("../controller/projects.js");
const options = require("../controller/options.js");
const status = require("../controller/project_status.js");
const location = require("../controller/project_location.js");
const project_category = require("../controller/projectCategory.js");
const project_amenities = require("../controller/project_amenities.js");
const project_options = require("../controller/projectOptions.js");

const about = require("../controller/web_about.js");
const webBlog = require("../controller/web_blog.js");
const webcareer = require("../controller/web_career.js");
const webcontact = require("../controller/web_contact.js");
const webfaqs = require("../controller/web_faqs.js");

const webproject = require("../controller/web_projects.js");
const webpreprojects = require("../controller/web_pre_projects.js");

const cropperLogic = require("../controller/cropper.js");
const connection = require("../connection.js");
const sub_category = require("../controller/sub_category.js");
const pre_projects = require("../controller/preprojects.js");


///////////////////////////////////////////
const home = require("../controller/home.js");
const verticles = require("../controller/verticles.js");
const blog = require("../controller/blog.js");
const users = require("../controller/users.js");
const whyfrp = require("../controller/whyfrp.js");
const service = require("../controller/service.js");
const store_setting = require("../controller/store_setting.js");


const applicant = require("../controller/application.js");
const partners = require("../controller/partners.js");

const slider = require("../controller/slider.js");
const address = require("../controller/address.js");
const webfooter = require("../controller/web_footer.js");


const webverticles = require("../controller/web_verticals.js");
const team = require("../controller/team.js");
const contact_form = require("../controller/contact_form.js")
const team_form = require("../controller/team_form.js")
const partner_form = require("../controller/partner_form.js")
const web_frp = require("../controller/web_frp.js");
const webservice = require("../controller/web_service.js");
const webapplication = require("../controller/web_application.js");
const websustainability = require("../controller/web_sustainability.js");
const sustainability = require("../controller/sustainability.js");
const webteam = require("../controller/web_team.js");
const webpartner = require("../controller/webpartner.js");















//authentication
router.post("/register", middleware.register);
router.post("/login", middleware.login);
router.get("/logout", middleware.logout);




//webpartner
router.get("/getallwebpartner", webpartner.getallwebpartner);
router.get("/getbyidwebpartner/:id", webpartner.getbyidwebpartner);
router.post("/createwebpartner", webpartner.createwebpartner);
router.put("/updatebyidwebpartner/:id?", webpartner.updatebyidwebpartner);
router.put("/updatewebpartner-status/:id", webpartner.updatebyidwebpartnerstatus);
router.delete("/deletebyidwebpartner/:id", webpartner.deletebyidwebpartner);




//web_frp
router.get("/getallweb_frp", web_frp.getallwebfrp);
router.get("/getbyidweb_frp/:id", web_frp.getbyidwebfrp);
router.post("/createweb_frp", web_frp.createwebfrp);
router.put("/updatebyidweb_frp/:id?", web_frp.updatebyidwebfrp);
router.put("/updateweb_frp-status/:id", web_frp.updatebyidwebfrpstatus);
router.delete("/deletebyidweb_frp/:id", web_frp.deletebyidwebfrp);

//sustainability
router.get("/getallsustainability", sustainability.getallsustainability);
router.get("/getbyidsustainability/:id", sustainability.getbyidsustainability);
router.post("/createsustainability", sustainability.createsustainability);
router.put("/updatebyidsustainability/:id ?", sustainability.updatebyidsustainability);
router.put("/updatesustainability-status/:id", sustainability.updatebyidenquirysustainabilitystatus);
router.delete("/deletebyidsustainability/:id", sustainability.deletebyidsustainability);




//webteam
router.get("/getallwebteam", webteam.getallwebteam);
router.get("/getbyidwebteam/:id", webteam.getbyidwebteam);
router.post("/createwebteam", webteam.createwebteam);
router.put("/updatebyidwebteam/:id ?", webteam.updatebyidwebteam);
router.put("/updatewebteam-status/:id", webteam.updatebyidwebteamstatus);
router.delete("/deletebyidwebteam/:id", webteam.deletebyidwebteam);


//webweb_sustainability
router.get("/getallwebsustainability", websustainability.getallwebsustainability);
router.get("/getbyidwebsustainability/:id", websustainability.getbyidwebsustainability);
router.post("/createwebsustainability", websustainability.createwebsustainability);
router.put("/updatebyidwebsustainability/:id ?", websustainability.updatebyidwebsustainability);
router.put("/updatewebsustainability-status/:id", websustainability.updatebyidwebsustainabilitystatus);
router.delete("/deletebyidwebsustainability/:id", websustainability.deletebyidwebsustainability);

//webapplication
router.get("/getallwebapplication", webapplication.getallwebapplication);
router.get("/getbyidwebapplication/:id", webapplication.getbyidwebapplication);
router.post("/createwebapplication", webapplication.createwebapplication);
router.put("/updatebyidwebapplication/:id ?", webapplication.updatebyidwebapplication);
router.put("/updatewebapplication-status/:id", webapplication.updatebyidwebapplicationstatus);
router.delete("/deletebyidwebapplication/:id", webapplication.deletebyidwebapplication);


//webservice
router.get("/getallwebservice", webservice.getallwebservice);
router.get("/getbyidwebservice/:id", webservice.getbyidwebservice);
router.post("/createwebservice", webservice.createwebservice);
router.put("/updatebyidwebservice/:id ?", webservice.updatebyidwebservice);
router.put("/updatewebservice-status/:id", webservice.updatebyidwebservicestatus);
router.delete("/deletebyidwebservice/:id", webservice.deletebyidwebservice);



//team_form
router.get("/getallteam_form", team_form.getallteam_form);
router.get("/getbyidteam_form/:t_id", team_form.getbyidteam_form);
router.post("/createteam_form", team_form.upload.single("resume"), team_form.createteam_form);
router.put("/updatebyidteam_form/:t_id",team_form.upload.single("resume"), team_form.updatebyidteam_form);
router.put("/updatebyidteam_form/:t_id?", team_form.updatebyidteam_form);
router.put("/updateuser-status/:t_id?", team_form.updatebyidassociateteam_formtatus);
router.delete("/deletebyidteam_form/:t_id", team_form.deletebyidteam_form);




//partner_form
router.get("/getallpartner_form", partner_form.getallpartner_form);
router.get("/getbyidpartner_form/:c_id", partner_form.getbyidpartner_form);
router.post("/createpartner_form", partner_form.createpartner_form);
router.put("/updatebyidpartner_form/:c_id?", partner_form.updatebyidpartner_form);
router.put("/updateuser-status/:c_id?", partner_form.updatebyidassociatepartner_formstatus);
router.delete("/deletebyidpartner_form/:c_id", partner_form.deletebyidpartner_form);




//contact_form
router.get("/getallcontact_form", contact_form.getallcontact_form);
router.get("/getbyidcontact_form/:c_id", contact_form.getbyidcontact_form);
router.post("/createcontact_form", contact_form.createcontact_form);
router.put("/updatebyidcontact_form/:c_id?", contact_form.updatebyidcontact_form);
router.put("/updateuser-status/:c_id?", contact_form.updatebyidassociatecontact_formtatus);
router.delete("/deletebyidcontact_form/:c_id", contact_form.deletebyidcontact_form);


//webverticles
router.get("/getallwebverticles", webverticles.getallwebverticles);
router.get("/getbyidwebverticles/:id", webverticles.getbyidwebverticles);
router.post("/createwebverticles", webverticles.createwebverticles);
router.put("/updatebyidwebverticles/:id ?", webverticles.updatebyidwebverticles);
router.put("/updatewebverticles-status/:id", webverticles.updatebyidwebverticlesstatus);
router.delete("/deletebyidwebverticles/:id", webverticles.deletebyidwebverticles);


//web_home
router.get("/getallhome", home.getallhome);
router.get("/getbyidhome/:home_id", home.getbyidhome);
router.post("/createhome", home.createhome);
router.put("/updatebyidhome/:home_id?", home.updatebyidhome);
router.put("/updatehome-status/:home_id", home.updatebyidhomestatus);
router.delete("/deletebyidhome/:home_id", home.deletebyidhome);

//verticles
router.get("/getallverticles", verticles.getallverticles);
router.get("/getbyidverticles/:v_id", verticles.getbyidverticles);
router.post("/createverticles", verticles.createverticles);
router.put("/updatebyidverticles/:v_id?", verticles.updatebyidverticles);
router.put("/updateverticles-status/:v_id", verticles.updatebyidverticlesstatus);
router.delete("/deletebyidverticles/:v_id", verticles.deletebyidverticles);


//testimonial
router.get("/getalltestimonial", testimonial.getalltestimonial);
router.get("/getbyidtestimonial/:testimonial_id",testimonial.getbyidtestimonial);
router.post("/createtestimonial", testimonial.createtestimonial);
router.put("/updatebyidtestimonial/:testimonial_id?",testimonial.updatebyidtestimonial);
router.put("/updatebyidtestimonial-status/:testimonial_id?",testimonial.updatebyidenquirytestimonialstatus);
router.delete( "/deletebyidtestimonial/:testimonial_id",testimonial.deletebyidtestimonial);

//blog
router.get("/getallblog", blog.getallblog);
router.get("/getbyidblog/:blog_id", blog.getbyidblog);
router.post("/createblog", blog.createblog);
router.put("/updatebyidblog/:blog_id?", blog.updatebyidblog);
router.put("/updateblog-status/:blog_id?", blog.updatebyidblogsstatus);
router.delete("/deletebyidblog/:blog_id", blog.deletebyidblog);


//users
router.get("/getallusers", users.getallusers);
router.get("/getbyidusers/:user_id", users.getbyidusers);
router.post("/createusers", users.createusers);
router.put("/updatebyidusers/:user_id?", users.updatebyidusers);
router.put("/updateuser-status/:user_id?", users.updatebyidassociateuserstatus);
router.delete("/deletebyidusers/:user_id", users.deletebyidusers);

//whyfrp
router.get("/getallwhyfrp", whyfrp.getallwhyfrp);
router.get("/getbyidwhyfrp/:f_id", whyfrp.getbyidwhyfrp);
router.post("/createwhyfrp", whyfrp.createwhyfrp);
router.put("/updatebyidwhyfrp/:f_id?", whyfrp.updatebyidwhyfrp);
router.put("/updatewhyfrp-status/:f_id?",whyfrp.updatebyidwhyfrpstatus);
router.delete("/deletebyidwhyfrp/:f_id",whyfrp.deletebyidwhyfrp);

//partners
router.get("/getallpartners", partners.getallpartners);
router.get("/getbyidpartners/:id", partners.getbyidpartners);
router.post("/createpartners", partners.createpartners);
router.put("/updatebyidpartners/:id?", partners.updatebyidpartners);
router.delete("/deletebyidpartners/:id",partners.deletebyidpartners);



//applicant
router.get("/getallapplicant", applicant.getallapplicant);
router.get("/getbyidapplicant/:applicant_id", applicant.getbyidapplicant);
router.post("/createapplicant", applicant.createapplicant);
router.put("/updatebyidapplicant/:applicant_id?",applicant.updatebyidapplicant);
router.put("/updateapplicant-status/:applicant_id",applicant.updatebyidapplicantstatus);
router.delete("/deletebyidapplicant/:applicant_id",applicant.deletebyidapplicant);

//web_slider
router.get("/getallslider", slider.getallslider);
router.get("/getbyidslider/:slider_id", slider.getbyidslider);
router.post("/createslider", slider.createslider);
router.put("/updatebyidslider/:slider_id?", slider.updatebyidslider);
router.put("/updateslider-status/:slider_id", slider.updatebyidsliderstatus);
router.delete("/deletebyidslider/:slider_id", slider.deletebyidslider);

//address
router.get("/getalladdress", address.getalladdress);
router.get("/getbyidaddress/:address_id", address.getbyidaddress);
router.post("/createaddress", address.createaddress);
router.put("/updatebyidaddress/:address_id?", address.updatebyidaddress);
router.put( "/updateaddress-status/:address_id", address.updatebyidaddressstatus);
router.delete("/deletebyidaddress/:address_id", address.deletebyidaddress);

//web_footer
router.get("/getallfooter", webfooter.getallwebfooter);
router.get("/getbyidfooter/:id", webfooter.getbyidwebfooter);
router.post("/createfooter", webfooter.createwebfooter);
router.put("/updatebyidfooter/:id?", webfooter.updatebyidwebfooter);
router.put("/updatefooter-status/:id", webfooter.updatebyidwebfooterstatus);
router.delete("/deletebyidfooter/:id", webfooter.deletebyidwebfooter);

//service
router.get("/getallservice", service.getallservice);
router.get("/getbyidservice/:s_id", service.getbyidservice);
router.post("/createservice", service.createservice);
router.put("/updatebyidservice/:s_id?", service.updatebyidservice);
router.put("/updateservice-status/:s_id", service.updatebyidservicestatus);
router.delete("/deletebyidservice/:s_id", service.deletebyidservice);

//store_setting
router.get("/getallstore_setting", store_setting.getallstore_setting);
router.get("/getbyid-store_setting/:store_id",store_setting.getbyidstore_setting);
router.post("/create-store_setting", store_setting.createstore_setting);
router.put("/update-store_setting/:store_id", store_setting.updatebyidstore_setting);
router.put("/status-store_setting/:store_id",store_setting.updatebyidstore_settingstatus);
router.delete("/delete-store_setting/:store_id",store_setting.deletebyidstore_setting);


//web_about
router.get("/getallabout", about.getallabout);
router.get("/getbyidabout/:id", about.getbyidabout);
router.post("/createabout", about.createabout);
router.put("/updatebyidabout/:id?", about.updatebyidabout);
router.put("/updateabout-status/:id", about.updatebyidaboutstatus);
router.delete("/deletebyidabout/:id", about.deletebyidabout);


//team
router.get("/getallteam", team.getallteam);
router.get("/getbyidteam/:t_id", team.getbyidteam);
router.post("/createteam", team.createteam);
router.put("/updatebyidteam/:t_id?", team.updatebyidteam);
router.put("/updateteam-status/:t_id", team.updatebyidteamstatus);
router.delete("/deletebyidteam/:t_id", team.deletebyidteam);






















//image-cropper
router.get("/transform/:filename(*)", cropperLogic.cropperLogic);

router.get("/test", async (req, res) => {
  const y = await connection.query("select project_id from project_amenities where project_id=7");
  const x = await connection.query(`SELECT pa.project_id, JSON_ARRAYAGG( JSON_OBJECT( 'amenities_id', pa.amenities_id, 'amenities_name', a.name ) ) AS amenities FROM amenities AS a JOIN project_amenities AS pa ON pa.amenities_id = a.amenities_id JOIN  WHERE pa.project_id = 3`
  );
  res.json({ data: x[0], scn: y[0] });
});








































//pre-projects
router.get("/getallpreprojects", pre_projects.getallpreprojects);
router.delete(
  "/deletebyidpreprojects/:id",
  pre_projects.deletebyidpre_projects
);
router.post("/createpreprojects", pre_projects.createpreprojects);
router.put("/updatebyidpreprojects/:id", pre_projects.updatebyidpreprojects);
router.get("/getbyidpreprojects/:id", pre_projects.getbyidpreprojects);






//web_pre_projects
router.get("/getallwebpreprojects", webpreprojects.getallpreprojects);
router.put(
  "/updatebyidwebpreprojects/:id?",
  webpreprojects.updatebyidpreprojects
);

//web_blog
router.get("/getallwebblog", webBlog.getallwebBlog);
router.get("/getbyidwebblog/:id", webBlog.getbyidwebBlog);
router.post("/createwebblog", webBlog.createwebBlog);
router.put("/updatebyidwebblog/:id?", webBlog.updatebyidwebBlog);
router.put("/updatewebblog-status/:id", webBlog.updatebyidwebBlogstatus);
router.delete("/deletebyidwebblog/:id", webBlog.deletebyidwebBlog);

//web_career
router.get("/getallcareer", webcareer.getallwebcareer);
router.get("/getbyidcareer/:id", webcareer.getbyidwebcareer);
router.post("/createcareer", webcareer.createwebcareer);
router.put("/updatebyidcareer/:id?", webcareer.updatebyidwebcareer);
router.put("/updatecareer-status/:id", webcareer.updatebyidwebcareerstatus);
router.delete("/deletebyidcareer/:id", webcareer.deletebyidwebcareer);

//web_contact
router.get("/getallcontact", webcontact.getallwebcontact);
router.get("/getbyidcontact/:id", webcontact.getbyidwebcontact);
router.post("/createcontact", webcontact.createwebcontact);
router.put("/updatebyidcontact/:id?", webcontact.updatebyidwebcontact);
router.put("/updatecontact-status/:id", webcontact.updatebyidwebcontactstatus);
router.delete("/deletebyidcontact/:id", webcontact.deletebyidwebcontact);

//web_faqs
router.get("/getallwebfaqs", webfaqs.getallwebfaqs);
router.get("/getbyidwebfaqs/:id", webfaqs.getbyidwebfaqs);
router.post("/createwebfaqs", webfaqs.createwebfaqs);
router.put("/updatebyidwebfaqs/:id?", webfaqs.updatebyidwebfaqs);
router.put("/updatewebfaqs-status/:id", webfaqs.updatebyidwebfaqsstatus);
router.delete("/deletebyidwebfaqs/:id", webfaqs.deletebyidwebfaqs);



//web_project
// router.get('/getallproject',webproject.getallwebproject);
// router.get('/ ',webproject.getbyidwebproject);
// router.post('/createproject',webproject.createwebproject);
// router.put('/updatebyidproject/:id?',webproject.updatebyidwebproject);
// router.put('/updateproject-status/:id',webproject.updatebyidwebprojectstatus);
// router.delete('/deletebyidproject/:id',webproject.deletebyidwebproject);

router.get("/getallsub_category", sub_category.getallsubcategories);
router.get("/getbyidsub_category/:sub_cat_id", sub_category.getbyidsubcategory);
router.post("/createsub_category", sub_category.createsubcategory);
router.put(
  "/updatebyidsub_category/:sub_cat_id",
  sub_category.updatebyidsubcategory
);
router.put(
  "/updatebyidsub_category-status/:sub_cat_id",
  sub_category.updateSubCatstatus
);
router.delete(
  "/deletebyidsub_category/:sub_cat_id",
  sub_category.deletebyidsubcategory
);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//address
router.get("/getalladdress", address.getalladdress);
router.get("/getbyidaddress/:address_id", address.getbyidaddress);
router.post("/createaddress", address.createaddress);
router.put("/updatebyidaddress/:address_id?", address.updatebyidaddress);
router.put(
  "/updateaddress-status/:address_id",
  address.updatebyidaddressstatus
);
router.delete("/deletebyidaddress/:address_id", address.deletebyidaddress);

//applicant
// router.get("/getallapplicant", jobapplicant.getallapplicant);
// router.get("/getbyidapplicant/:applicant_id", jobapplicant.getbyidapplicant);

// router.post("/createapplicant", jobapplicant.createapplicant);
// router.put("/updatebyidapplicant/:applicant_id?",jobapplicant.updatebyidapplicant);
// router.put("/updateapplicant-status/:applicant_id",jobapplicant.updatebyidapplicantstatus);
// router.delete("/deletebyidapplicant/:applicant_id",jobapplicant.deletebyidapplicant);




//blog_category
router.get("/getallblog_category", blog_category.getallblog_category);
router.get(
  "/getbyidblog_category/:category_id",
  blog_category.getbyidblog_category
);
router.post("/createblog_category", blog_category.createblog_category);
router.put(
  "/updatebyidblog_category/:category_id?",
  blog_category.updatebyidblog_category
);
router.put(
  "/updateblog_category/:category_id?",
  blog_category.updatebyidblog_categorystatus
);
router.delete(
  "/deletebyidblog_category/:category_id",
  blog_category.deletebyidblog_category
);

//buyer_guide
router.get("/getallbuyer", buyer.getallbuyer);
router.get("/getbyidbuyer/:buyer_id", buyer.getbyidbuyer);
router.post("/createbuyer", buyer.createbuyer);
router.put("/updatebyidbuyer/:buyer_id?", buyer.updatebyidbuyer);
router.put("/updatebuyer-status/:buyer_id?", buyer.updatebybuyeridstatus);
router.delete("/deletebyidbuyer/:buyer_id", buyer.deletebyidbuyer);






//enquiries
router.get("/getallenquiries", enquiries.getallEnquiry);

router.get("/getbyidenquiries/:enquiry_id", enquiries.getbyidenquiries);
router.post("/createenquiries", enquiries.createenquiries);
router.put("/updatebyidenquiries/:enquiry_id?", enquiries.updatebyidenquiries);
router.put(
  "/updateenquiries-status/:enquiry_id?",
  enquiries.updatebyidenquirystatus
);
router.delete(
  "/deletebyidenquiries/:enquiry_id",
  enquiries.deletebyidenquiries
);

//fact_figure
router.get("/getallfnf", fact_figire.getallfactfigures);
router.get("/getbyidfnf/:fact_figure_id", fact_figire.getbyidfactfigures);
router.post("/createfnf", fact_figire.createfactfigure);
router.put("/updatebyidfnf/:fact_figure_id?", fact_figire.updatebyidfactfigure);
router.put(
  "/updatefnf-status/:fact_figure_id?",
  fact_figire.updatebyidfactfigurestatus
);
router.delete(
  "/deletebyidfnf/:fact_figure_id",
  fact_figire.deletebyidfactfigure
);

//job
router.get("/getalljob", job.getalljob);
router.get("/getbyidjob/:job_id", job.getbyidjob);
router.post("/createjob", job.createjob);
router.put("/updatebyidjob/:job_id", job.updatebyidjob);
router.put("/updatebyidjob-status/:job_id", job.updatebyidjobstatus);
router.delete("/deletebyidjob/:job_id", job.deletebyidjob);

//management
router.get("/getallmanagement", management.getallmanagement);
router.get("/getbyidmanagement/:management_id", management.getbyidmanagement);
router.post("/createmanagement", management.createmanagement);
router.put(
  "/updatebyidmanagement/:management_id?",
  management.updatebyidmanagement
);
router.put(
  "/updatebyidmanagement-status/:management_id",
  management.updatebyidmanagementstatus
);
router.delete(
  "/deletebyidmanagement/:management_id",
  management.deletebyidmanagement
);

//social_links
router.get("/getallsocial", social.getallsocial);
router.get("/getbyidsocial/:social_id", social.getbyidsocial);
router.post("/createsocial", social.createsocial);
router.put("/updatebyidsocial/:social_id", social.updatebyidsocial);
router.put(
  "/updatebyidsocial-status/:social_id",
  social.updatebyidsocialstatus
);
router.delete("/deletebyidsocial/:social_id", social.deletebyidsocial);

//project
router.get("/getallproject", project.getallproject);
router.get("/getbyidproject/:project_id", project.getbyidproject);
router.post("/createproject", project.createproject);
router.put("/update/:project_id", project.updatebyidproject);
router.put("/status/:project_id", project.updatebyidprojectstatus);
router.delete("/projectd/:project_id", project.deletebyidproject);
router.post("/createspecification", project.createSpecification);
router.put("/updatespecification/:id", project.updateSpecification);

//options
router.get("/getalloptions", options.getalloptions);
router.get("/getbyidoptions/:options_id", options.getbyidoptions);
router.post("/createoptions", options.createoptions);
router.put("/updatebyidoptions/:options_id", options.updatebyidoptions);
router.put(
  "/updatebyidoptions-status/:options_id",
  options.updatebyidoptionsstatus
);
router.delete("/deletebyidoptions/:options_id", options.deletebyidoptions);

//location
router.get("/get-all-location", location.getAllProjectLocation);
router.post("/createlocation", location.createlocation);
router.get("/getbyid-location/:pl_id", location.getbyidlocation);
router.put("/updatebyid-location/:pl_id", location.updatebyidlocation);
router.delete("/deletebyid-location/:pl_id", location.deletebyidlocation);

//project_status
router.get("/get-all-ps", status.getAllProjectStatus);
router.post("/create-ps", status.createstatus);
router.get("/get-ps/:ps_id", status.getbyidstatus);
router.put("/update-ps/:ps_id", status.updatebyidstatus);
router.delete("/delete-ps/:ps_id", status.deletebyidstatus);

//project
router.get("/getallproject", project.getallproject);
router.get("/getbyidproject/:project_id", project.getbyidproject);
router.post("/createproject", project.createproject);
router.put("/updateProject/:project_id", project.updatebyidproject);
router.put("/statusProject/:project_id", project.updatebyidprojectstatus);
router.delete("/projectdeleted/:project_id", project.deletebyidproject);

//project_category
router.get("/getall-pcat", project_category.getallproject_category);
router.get("/getAllparent", project_category.getAllParent);
router.get("/getparent/:parent_id", project_category.getParentById);
router.get("/getbyid-pcat/:cat_id", project_category.getbyidproject_category);
router.post("/create-pcat", project_category.createproject_category);
router.put("/update-pcat/:cat_id", project_category.updatebyidproject_category);
router.put(
  "/status-pcat/:cat_id",
  project_category.updatebyidproject_categorystatus
);
router.delete(
  "/deleted-pcat/:cat_id",
  project_category.deletebyidproject_category
);

//project_amenities
router.get("/getall-amenities", project_amenities.getallProjectAmenities);
router.get(
  "/getbyid-amenities/:pa_id",
  project_amenities.getbyidproject_amenities
);


router.post("/create-amenities", project_amenities.createproject_amenities);
router.delete(
  "/delete-amenities/:pa_id",
  project_amenities.deletebyidproject_amenities
);
router.put("/update-amenities/:pa_id", project_amenities.updatebyidamenities);

//project-option
router.get("/getall-options", project_options.getAllProjectOption);
router.get("/getbyid-options/:po_id", project_options.getbyidproject_option);
router.post("/create-options", project_options.createproject_option);
router.delete(
  "/delete-options/:po_id",
  project_options.deletebyidproject_option
);
//filemanager
router.get("/get-files/:directory(*)", filemanager.fetchAllFiles);
router.post("/create-directory/:directory(*)", filemanager.createDirectory);
router.post("/upload-file/:directory(*)", filemanager.uploadFile);
router.delete("/delete-directory/:directory(*)", filemanager.deleteDirectory);
router.delete("/delete-all/:directory(*)", filemanager.deleteAll);



module.exports = router;
