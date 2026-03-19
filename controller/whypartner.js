const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallwhypartner = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from whypartner  where status >=0 "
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

const getbyidwhypartner = async (req, res) => {
  try {
    const {id	 } = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        meaase: "ID not found",
      });
    }

    const data = await connection.query(
      "select * from whypartner WHERE id	 = ?",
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

const createwhypartner = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { title, des, icon, status } = req.body;

    const data = await connection.query(
      "INSERT INTO whypartner (title, des, icon, status, ip) VALUES (?, ?, ?, ?, ?)",
      [title, des, icon, status, clientIP]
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


const updatebyidwhypartner = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {id } = req.params;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { title, des, icon, status } = req.body;

    const data = await connection.query(
      "UPDATE whypartner SET title=?, des=?, icon=?, status=?, ip=? WHERE id=?",
      [title, des, icon, status, clientIP,id]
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


const deletebyidwhypartner = async (req, res) => {
  try {
    const {id	 } = req.params;
    if (!id	) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE whypartner SET status=-1 WHERE id	=?",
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

const updatebyidwhypartnerstatus = async (req, res) => {
  const {id	 } = req.params;
  if (!id	) {
    res.status(200).json({
      status: false,
      message: "ID not found",
    });
  }
  const { status } = req.body;
  const data = await connection.query(
    "UPDATE whypartner set status=? WHERE id	 = ?",
    [status,id	]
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
  getallwhypartner,
  getbyidwhypartner,
  createwhypartner,
  updatebyidwhypartner,
  deletebyidwhypartner,
  updatebyidwhypartnerstatus,
};






