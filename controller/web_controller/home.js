const connection = require("../../connection");

const getAllHome = async (req, res) => {
  try {
    const [home] = await connection.query(
      `SELECT * FROM web_home WHERE status=1 LIMIT 1`
    );
   
    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [address] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [servicesResult] = await connection.query(`SELECT * FROM service WHERE status=1`);
    const [whyfrpResult] = await connection.query(`SELECT * FROM whyfrp WHERE status=1`);
    const [applicationResult] = await connection.query(`SELECT * FROM application WHERE status=1`);
    const [testimonialResult] = await connection.query(`SELECT * FROM testimonials WHERE status=1`);
    const [partnersResult] = await connection.query(`SELECT * FROM partners WHERE status=1`);
    const [blogResult] = await connection.query(`SELECT * FROM blog WHERE status=1`);
    const [sliderResult] = await connection.query(`SELECT * FROM web_slider WHERE status=1`);
    const [webVerticalsResult] = await connection.query(
      `SELECT * FROM web_verticals WHERE status = 1 ORDER BY CAST(sort_order AS UNSIGNED) ASC`
    );
    const [storesettingsResult] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);

    const safeParse = (value, fallback = []) => {
      try {
        const parsed = value ? JSON.parse(value) : fallback;
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        return fallback;
      }
    };

    const blogs = blogResult.map(item => {
      const photos = safeParse(item.author_photo, ["default.jpg"]);
      item.author_photo = photos[0];
      return item;
    });

    const partners = partnersResult.map(item => {
      const logos = safeParse(item.logo, ["default.jpg"]);
      item.logo = logos[0];
      return item;
    });

    const application = applicationResult.map(item => {
      item.image = safeParse(item.image, []);
      return item;
    });

    const services = servicesResult.map(item => {
      item.image = safeParse(item.image, []);
      return item;
    });

    const whyfrp = whyfrpResult.map(item => {
      const icons = safeParse(item.icon, ["default.jpg"]);
      item.icon = icons[0];
      return item;
    });

    const testimonial = testimonialResult.map(item => {
      const images = safeParse(item.image, ["default.jpg"]);
      item.image = images[0];
      return item;
    });

    const slider = sliderResult.map(item => {
      const images = safeParse(item.slider_image, ["default.jpg"]);
      item.slider_image = images[0];
      return item;
    });

    const verticals = webVerticalsResult.map(item => {
      const logos = safeParse(item.logo, ["default.jpg"]);
      const images = safeParse(item.image, ["default.jpg"]);
      return {
        ...item,
        logo: logos[0],
        image: images[0],
        name: item.name ? String(item.name).trim() : "",
      };
    });

    let storeSettings = {};
    if (storesettingsResult.length > 0) {
      const row = storesettingsResult[0];
      const logo1Arr = safeParse(row.logo1, ["default.jpg"]);
      const logo2Arr = safeParse(row.logo2, ["default.jpg"]);
      storeSettings = {
        ...row,
        logo1: logo1Arr[0],
        logo2: logo2Arr[0],
      };
    }

    if (home.length > 0) {
      home[0].home_video = safeParse(home[0].home_video, ["default.mp4"])[0];
      home[0].mv_image = safeParse(home[0].mv_image, ["default.jpg"])[0];
    }

    res.render("home", {
      home,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      page: {
        meta_title: home.length > 0 && home[0].meta_title ? home[0].meta_title : "CREO COMPOSITES | Home",
        meta_des: home.length > 0 && home[0].meta_des
          ? home[0].meta_des
          : "CREO COMPOSITES delivers innovative FRP and carbon fiber solutions for industrial and commercial applications.",
      },
      address,
      verticals,
      services,
      whyfrp,
      application,
      testimonial,
      partners,
      blogs,
      slider,
      storeSettings,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAllHome };
