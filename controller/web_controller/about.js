const connection = require("../../connection");
const { getIp } = require("../clientIP");

const getAllAbout = async (req, res) => {
  try {
    const [about] = await connection.query(`SELECT * FROM web_about WHERE status=1`);
    const [home] = await connection.query(`SELECT * FROM web_home WHERE status=1`);
    const [team] = await connection.query(`SELECT * FROM team WHERE status=1`);
    const [partners] = await connection.query(`SELECT * FROM partners WHERE status=1`);
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const aboutData = about.length > 0 ? about[0] : {};
    
    const page = {
      meta_title: aboutData.meta_title || "",
      meta_des: aboutData.meta_des || "",
    };

    res.render("about", {
       page,
      about: aboutData,
      home: home.length > 0 ? home[0] : null,
      team: team.length > 0 ? team : null,
      partners: partners.length > 0 ? partners : null,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
     
    });



  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = { getAllAbout };
