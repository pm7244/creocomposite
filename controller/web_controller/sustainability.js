const connection = require("../../connection");

const getAllsustainability = async (req, res) => {
  try {
    const [websustainability] = await connection.query(
      `SELECT * FROM web_sustainability WHERE status=1`
    );
    const [sustainability] = await connection.query(
      `SELECT * FROM sustainability WHERE status=1`
    );
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const page = {
      meta_title:
        websustainability[0]?.meta_title || "CREO COMPOSITES | Sustainability",
      meta_des:
        websustainability[0]?.meta_des ||
        "Discover how CREO COMPOSITES integrates eco-friendly materials, energy-efficient processes, and sustainable practices in FRP and composite manufacturing.",
    };

    res.render("sustainability", {
      websustainability: websustainability.length > 0 ? websustainability[0] : {},
      sustainability: sustainability.length > 0 ? sustainability : [],
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      page,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllsustainability,
};
