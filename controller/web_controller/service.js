const connection = require("../../connection");
const { getIp } = require("../clientIP");

const getAllservice = async (req, res) => {
  try {
    const [rows] = await connection.query(`SELECT * FROM service WHERE status=1`);
    const [webservice] = await connection.query(`SELECT * FROM web_service WHERE status=1`);
    const [partners] = await connection.query(`SELECT * FROM partners WHERE status=1`);
    const [home] = await connection.query(`SELECT * FROM web_home WHERE status=1`);
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const services = rows.map(service => {
      let images = [];
      try {
        images = JSON.parse(service.image);
      } catch (e) {
        images = [service.image];
      }
      return { ...service, images };
    });

    const page = {
      meta_title: webservice[0]?.meta_title || "CREO COMPOSITES | Our Services",
      meta_des:
        webservice[0]?.meta_des ||
        "Explore the advanced FRP and carbon fiber solutions by CREO COMPOSITES. We deliver innovative, durable, and efficient composite products across industries.",
    };

    res.render("service", {
      services,
      webservice: webservice.length > 0 ? webservice[0] : null,
      partners: partners.length > 0 ? partners : null,
      home: home.length > 0 ? home[0] : null,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
      page,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getServiceSlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const [rows] = await connection.query(
      "SELECT * FROM service WHERE slug = ? AND status = 1",
      [slug]
    );
       const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [addresss] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    if (rows.length === 0) {
      return res.status(404).render("404");
    }

    let service = rows[0];

    const parseField = (field) => {
      try {
        const parsed = JSON.parse(service[field]);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        return service[field] ? [service[field]] : [];
      }
    };

    service.images = parseField("image");
    service.banner_imgs = parseField("banner_img");
    service.detail_imgs = parseField("detail_img");

    const [allServices] = await connection.query(
      "SELECT title, slug FROM service WHERE status = 1"
    );

    const page = {
      meta_title: service?.meta_title || `${service.title} | CREO COMPOSITES`,
      meta_des:
        service?.meta_des ||
        `Learn more about ${service.title} from CREO COMPOSITES — leaders in FRP and carbon fiber technology for diverse industrial applications.`,
    };

    res.render("service_detail", {
      service,
      allServices,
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
  getAllservice,
  getServiceSlug,
};
