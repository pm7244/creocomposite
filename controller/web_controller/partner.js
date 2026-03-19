const connection = require("../../connection");

const getAllpartner = async (req, res) => {
  try {
    const [partners] = await connection.query("SELECT * FROM web_partner ORDER BY id DESC");
    const [services] = await connection.query("SELECT * FROM service WHERE status=1");
    const [partner_form] = await connection.query("SELECT * FROM partner_form WHERE status=1");
    const [whypartner] = await connection.query("SELECT * FROM whypartner WHERE status=1");
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const page = {
      meta_title: partners[0]?.meta_title || "CREO COMPOSITES | Partners",
      meta_des:
        partners[0]?.meta_des ||
        "Discover CREO COMPOSITES’ trusted partners and collaborations in FRP and carbon fiber solutions. Learn how we deliver innovation and quality with our partners.",
    };

    res.render("partner", {
      partners: partners.length > 0 ? partners[0] : null,
      services: services || [],
      partner_form: partner_form.length > 0 ? partner_form[0] : null,
      whypartner: whypartner || [],
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      page,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

module.exports = {
  getAllpartner,
};
