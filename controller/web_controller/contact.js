const connection = require("../../connection");

const getAllContact = async (req, res) => {
  try {
    // Fetch contact info (this will include meta_title & meta_des from DB)
    const [rows] = await connection.query(
      "SELECT * FROM web_contact WHERE status=1"
    );

    // Fetch address (single + list)
    const [address] = await connection.query(
      "SELECT * FROM address WHERE status=1"
    );
    const [addresss] = await connection.query(
      "SELECT * FROM address WHERE status=1"
    );

    // Fetch footer and store settings
    const [web_footer] = await connection.query(
      "SELECT * FROM web_footer WHERE status=1"
    );
    const [store_setting] = await connection.query(
      "SELECT * FROM store_setting WHERE status=1"
    );

    const contact = rows.length > 0 ? rows[0] : null;

    // Render page — meta info directly from DB
    res.render("contact", {
      title: "Contact",
      page: {
        meta_title: contact ? contact.meta_title : "",
        meta_des: contact ? contact.meta_des : "",
      },
      contact,
      address: address.length > 0 ? address[0] : null,
      addresss: addresss.length > 0 ? addresss : null,
      web_footer: web_footer.length > 0 ? web_footer[0] : null,
      store_setting: store_setting.length > 0 ? store_setting[0] : null,
    });

  } catch (error) {
    console.error("Error fetching contact data:", error);
    res.status(500).send("Server Error: " + error.message);
  }
};

module.exports = { getAllContact };





// const getAllContact = async (req, res) => {
//     try {
//         const [contact] = await connection.query("select * from web_contact where status=1");
//         const [address]= await connection.query("select * from address where status=1");

//         if (contact.length > 0 || address.length >0) {

//             res.status(200).json({
//                 contact: contact,
//                 address :address
//             })

//         } else {

//             res.status(404).json({
//                 message: "Record Not Found"
//             })
//         }
//     } catch (error) {

//         res.status(500).json({
//             message: error.message
//         })

//     }
// }

// module.exports ={
//     getAllContact
// }