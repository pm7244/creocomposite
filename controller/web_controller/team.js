const connection = require("../../connection");

const getAllteam = async (req, res) => {
  try {
    const [rows] = await connection.query(
      "SELECT * FROM team_form ORDER BY t_id DESC"
    );
    const [webteam] = await connection.query(
      "SELECT * FROM web_team WHERE status=1"
    );
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const page = {
      meta_title: webteam[0]?.meta_title || "CREO COMPOSITES | Our Team",
      meta_des:
        webteam[0]?.meta_des ||
        "Meet the skilled and dedicated team at CREO COMPOSITES, delivering innovative FRP and carbon fiber solutions across industries.",
    };

    res.render("team", {
      title: "Team",
      teamMembers: rows,
      webteam: webteam.length > 0 ? webteam[0] : null,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      page,
    });

  } catch (error) {
    res.status(500).send("Server Error: " + error.message);
  }
};

module.exports = {
  getAllteam,
};
