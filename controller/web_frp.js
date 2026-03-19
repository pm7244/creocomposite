const connection = require("../connection");
const { getIP } = require("./clientIP");

const getallwebfrp = async (req, res) => {
  try {
    const data = await connection.query(
      "SELECT * FROM web_frp WHERE status >= 0"
    );

    if (data && data[0].length > 0) {
      res.status(200).json({
        status: true,
        data: data[0],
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

const getbyidwebfrp = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query("SELECT * FROM web_frp WHERE id = ?", [
      id,
    ]);
    if (data[0][0]?.id) {
      return res.json({
        status: true,
        data: data[0],
      });
    } else {
      return res.json({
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

const createwebfrp = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {
      cover_img,
      breadcrumb,
      frp_title,
      frp_des,
      table_title,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const data = await connection.query(
      `INSERT INTO web_frp 
      (cover_img, breadcrumb, frp_title, frp_des, table_title, meta_title, meta_des, status, ip) 
      VALUES (?,?,?,?,?,?,?,?,?)`,
      [
        cover_img,
        breadcrumb,
        frp_title,
        frp_des,
        table_title,
        meta_title,
        meta_des,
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
    res.json({
      error: error.message,
    });
  }
};

const updatebyidwebfrp = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;
    if (!id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const {
      cover_img,
      breadcrumb,
      frp_title,
      frp_des,
      table_title,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const data = await connection.query(
      `UPDATE web_frp 
      SET cover_img=?, breadcrumb=?, frp_title=?, frp_des=?, table_title=?, meta_title=?, meta_des=?, status=?, ip=? 
      WHERE id=?`,
      [
        cover_img,
        breadcrumb,
        frp_title,
        frp_des,
        table_title,
        meta_title,
        meta_des,
        status,
        clientIP,
        id,
      ]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "Data updated successfully",
        ip: clientIP,
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const deletebyidwebfrp = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE web_frp SET status=-1 WHERE id=?",
      [id]
    );

    if (data[0].affectedRows) {
      return res.json({
        status: true,
        message: "Deleted successfully",
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const updatebyidwebfrpstatus = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { status } = req.body;

    const data = await connection.query(
      "UPDATE web_frp SET status=? WHERE id=?",
      [status, id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "Status updated successfully",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

module.exports = {
  getallwebfrp,
  getbyidwebfrp,
  createwebfrp,
  updatebyidwebfrp,
  updatebyidwebfrpstatus,
  deletebyidwebfrp,
};
