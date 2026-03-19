const connection = require("../../connection");
const { getIp } = require("../clientIP");

const getAllApplication = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT * FROM application WHERE status = 1");
    const [webapplication] = await connection.query("SELECT * FROM web_application WHERE status = 1");
    const [web_footer] = await connection.query("SELECT * FROM web_footer WHERE status=1");
    const [addresss] = await connection.query("SELECT * FROM address WHERE status=1");
    const [store_setting] = await connection.query("SELECT * FROM store_setting WHERE status=1");

    const applications = rows.map(item => {
      try {
        item.images = item.image ? JSON.parse(item.image) : [];
      } catch (e) {
        item.images = [item.image];
      }
      return item;
    });

    const webAppData = webapplication.length > 0 ? webapplication[0] : {};

    const page = {
      meta_title: webAppData.meta_title || "",
      meta_des: webAppData.meta_des || "",
    };

    res.render("application", {
      applications,
      webapplication: webAppData,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      page, // Added page
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getsapplicationBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (!slug) {
      return res.status(400).json({ status: false, message: "Slug is required" });
    }

    const [rows] = await connection.query(
      "SELECT * FROM application WHERE a_slug = ? AND status = 1 LIMIT 1",
      [slug]
    );

    const [web_footer] = await connection.query("SELECT * FROM web_footer WHERE status=1");
    const [store_setting] = await connection.query("SELECT * FROM store_setting WHERE status=1");
    const [addresss] = await connection.query("SELECT * FROM address WHERE status=1");

    if (rows.length === 0) {
      return res.status(404).json({ status: false, message: "Application not found" });
    }

    const application = rows[0];

    try { application.images = application.image ? JSON.parse(application.image) : []; } 
    catch (e) { application.images = application.image ? [application.image] : []; }

    try { application.details_img = application.details_img ? JSON.parse(application.details_img) : []; } 
    catch (e) { application.details_img = application.details_img ? [application.details_img] : []; }

    try { application.banner_img = application.banner_img ? JSON.parse(application.banner_img) : []; } 
    catch (e) { application.banner_img = application.banner_img ? [application.banner_img] : []; }

    try { application.brochure = application.brochure ? JSON.parse(application.brochure) : []; } 
    catch (e) { application.brochure = application.brochure ? [application.brochure] : []; }

    const [applications] = await connection.query(
      "SELECT applicant_id, title, a_slug FROM application WHERE status = 1"
    );

    const page = {
      meta_title: application.meta_title || "",
      meta_des: application.meta_des || "",
    };

    res.render("application_detail", {
      application,
      applications,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      page, // Added page
    });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

module.exports = {
  getAllApplication,
  getsapplicationBySlug
};
