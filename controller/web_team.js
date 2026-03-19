const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallwebteam = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from web_team  where status >=0 "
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

const getbyidwebteam = async (req, res) => {
  try {
    const { id} = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        meaase: "ID not found",
      });
    }

    const data = await connection.query(
      "select * from web_team where id = ?",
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
const createwebteam = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { cover_img, breadcrumb, team_title, team_des, meta_title, meta_des, whywork_title, status } = req.body;

    const data = await connection.query(
      `INSERT INTO web_team 
      (cover_img, breadcrumb, team_title, team_des, meta_title, meta_des, whywork_title, status, ip) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [cover_img, breadcrumb, team_title, team_des, meta_title, meta_des, whywork_title, status, clientIP]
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


const updatebyidwebteam = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { cover_img, breadcrumb, team_title, team_des, meta_title, meta_des, whywork_title, status } = req.body;

    const data = await connection.query(
      `UPDATE web_team 
       SET cover_img=?, breadcrumb=?, team_title=?, team_des=?, meta_title=?, meta_des=?, whywork_title=?, status=?, ip=? 
       WHERE id=?`,
      [cover_img, breadcrumb, team_title, team_des, meta_title, meta_des, whywork_title, status, clientIP, id]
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



const deletebyidwebteam = async (req, res) => {
  try {
    const { id	} = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE web_team SET status=-1 WHERE id=?",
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

const updatebyidwebteamstatus = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    res.status(200).json({
      status: false,
      message: "ID not found",
    });
  }
  const { status } = req.body;
  const data = await connection.query(
    "UPDATE web_team set status=? where id	 = ?",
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
  getallwebteam,
  getbyidwebteam,
  createwebteam,
  updatebyidwebteam,
  deletebyidwebteam,
  updatebyidwebteamstatus,
};
