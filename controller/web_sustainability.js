const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallwebsustainability = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from web_sustainability  where status >=0 "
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

const getbyidwebsustainability = async (req, res) => {
  try {
    const { id} = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        meaase: "ID not found",
      });
    }

    const data = await connection.query(
      "select * from web_sustainability where id = ?",
      [id]
    );
    if (data[0][0]?.id) {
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

const createwebsustainability = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      cover_img,
      breadcrumb,
      sustainability_title,
      sustainability_des,
      sustainability_lastdes,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const data = await connection.query(
      `INSERT INTO web_sustainability 
      (cover_img, breadcrumb, sustainability_title, sustainability_des, sustainability_lastdes, meta_title, meta_des, status, ip) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cover_img,
        breadcrumb,
        sustainability_title,
        sustainability_des,
        sustainability_lastdes,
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
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const updatebyidwebsustainability = async (req, res) => {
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
      sustainability_title,
      sustainability_des,
      sustainability_lastdes,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const data = await connection.query(
      `UPDATE web_sustainability 
       SET cover_img=?, breadcrumb=?, sustainability_title=?, sustainability_des=?, sustainability_lastdes=?, meta_title=?, meta_des=?, status=?, ip=? 
       WHERE id=?`,
      [
        cover_img,
        breadcrumb,
        sustainability_title,
        sustainability_des,
        sustainability_lastdes,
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
        data: data[0],
        ip: clientIP,
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Nothing to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const deletebyidwebsustainability = async (req, res) => {
  try {
    const { id	} = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE web_sustainability SET status=-1 WHERE id=?",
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

const updatebyidwebsustainabilitystatus = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    res.status(200).json({
      status: false,
      message: "ID not found",
    });
  }
  const { status } = req.body;
  const data = await connection.query(
    "UPDATE web_sustainability set status=? where id	 = ?",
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
  getallwebsustainability,
  getbyidwebsustainability,
  createwebsustainability,
  updatebyidwebsustainability,
  deletebyidwebsustainability,
  updatebyidwebsustainabilitystatus,
};
