const connection = require("../../connection");
const { getIp } = require("../clientIP");

const getAllfrp = async (req, res) => {
  try {
    const [webfrp] = await connection.query(`SELECT * FROM web_frp WHERE status=1`);
    const [whyfrp] = await connection.query(`SELECT * FROM whyfrp WHERE status=1`);
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const page = {
      meta_title: webfrp[0]?.meta_title || "PERFECT ELECTRICALS | Why Choose Us",
      meta_des:
        webfrp[0]?.meta_des ||
        "Discover why PERFECT ELECTRICALS is a trusted name in transformer and electrical manufacturing. Learn more about our commitment to quality, innovation, and customer satisfaction.",
    };

    res.render("whyfrp", {
      webfrp: webfrp.length > 0 ? webfrp[0] : null,
      whyfrp,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      page,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getAllfrp,
};
