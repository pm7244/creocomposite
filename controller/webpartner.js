const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallwebpartner = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from web_partner  where status >=0 "
    );

    if (data && data[0].length > 0) {
      res.status(200).json({
        status: true,
        data: data[0],
        message: "get all post",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Record not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const getbyidwebpartner = async (req, res) => {
  try {
    const { id	 } = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        meaase: "ID not found",
      });
    }

    const data = await connection.query(
      "select * from web_partner where id	 = ?",
      [id	]
    );
    if (data[0][0]?.id	) {
      return res.json({
        status: true,
        data: data[0],
      });
    } else {
      return res.json({
        status: false,
        message: "failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const createwebpartner = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      cover_img,
      breadcrumb,
      partner_title,
      partner_des,
      meta_title,
      meta_des,
      whywork_partner,
      status,
    } = req.body;

    const data = await connection.query(
      `INSERT INTO web_partner 
      (cover_img, breadcrumb, partner_title, partner_des, meta_title, meta_des, whywork_partner, status, ip) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cover_img,
        breadcrumb,
        partner_title,
        partner_des,
        meta_title,
        meta_des,
        whywork_partner,
        status,
        clientIP,
      ]
    );

    res.status(200).json({
      status: true,
      data: data[0],
      ip: clientIP,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const updatebyidwebpartner = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const {
      cover_img,
      breadcrumb,
      partner_title,
      partner_des,
      meta_title,
      meta_des,
      whywork_partner,
      status,
    } = req.body;

    const data = await connection.query(
      `UPDATE web_partner 
       SET cover_img=?, breadcrumb=?, partner_title=?, partner_des=?, 
           meta_title=?, meta_des=?, whywork_partner=?, status=?, ip=? 
       WHERE id=?`,
      [
        cover_img,
        breadcrumb,
        partner_title,
        partner_des,
        meta_title,
        meta_des,
        whywork_partner,
        status,
        clientIP,
        id,
      ]
    );

    if (data[0].affectedRows > 0) {
      return res.json({
        status: true,
        data: data[0],
        ip: clientIP,
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "Record not found or nothing to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const deletebyidwebpartner = async (req, res) => {
  try {
    const { id	 } = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE web_partner SET status=-1 WHERE id	=?",
      [id	]
    );

    if (data[0].affectedRows == 1) {
      return res.json({
        status: true,
        message: " Deleted successfully",
      });
    } else if (data[0].affectedRows === 0) {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to delete",
      });
    }
  } catch (error) {
    res.json({
      status: false,
      error: error.message,
    });
  }
};

const updatebyidwebpartnerstatus = async (req, res) => {
  const { id	 } = req.params;
  if (!id	) {
    res.status(200).json({
      status: false,
      message: "ID not found",
    });
  }
  const { status } = req.body;
  const data = await connection.query(
    "UPDATE web_partner set status=? where id	 = ?",
    [status, id	]
  );
  if (data[0].changedRows) {
    res.status(200).json({
      status: true,
      message: "UPDATE data successsfully",
    });
  } else if (data[0].affectedRows === 0) {
    return res.status(404).json({
      status: false,
      message: "Wrong ID",
    });
  } else {
    res.status(404).json({
      status: false,
      message: "failed to update",
    });
  }
};

module.exports = {
  getallwebpartner,
  getbyidwebpartner,
  createwebpartner,
  updatebyidwebpartner,
  deletebyidwebpartner,
  updatebyidwebpartnerstatus,
};
