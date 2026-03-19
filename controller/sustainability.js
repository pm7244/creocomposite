const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallsustainability = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from sustainability where status >=0"
    );
    if (data && data[0].length > 0) {
      return res.status(200).json({
        message: "get all post",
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
      message: error.message,
    });
  }
};

const getbyidsustainability = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(404).json({
        status: false,
        message: "id not found",
      });
    }
    const data = await connection.query(
      "select * from sustainability where id = ?",
      [id]
    );
    if (data[0][0]?.id) {
      return res.status(200).json({
        status: true,
        data: data[0],
      });
    } else {
      res.status(404).json({
        staus: false,
        message: "failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const createsustainability = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { title, des, icon, status } = req.body;

    const data = await connection.query(
      `INSERT INTO sustainability (title, des, icon, status, ip) 
       VALUES (?, ?, ?, ?, ?)`,
      [title, des, icon, status, clientIP]
    );

    res.status(200).json({
      status: true,
      message: "Sustainability created successfully",
      data: data[0],
      ip: clientIP,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


const updatebyidsustainability = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "id is required",
      });
    }

    const { title, des, icon, status } = req.body;

    const data = await connection.query(
      `UPDATE sustainability 
       SET title = ?, des = ?, icon = ?, status = ?, ip = ?, updated_at = NOW() 
       WHERE id = ?`,
      [title, des, icon, status, clientIP, id]
    );

    if (data[0].changedRows) {
      return res.status(200).json({
        status: true,
        message: "Sustainability updated successfully",
        ip: clientIP,
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "No changes made or sustainability not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};



const deletebyidsustainability = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }
    const data = await connection.query(
      " update sustainability set status=-1 where id = ?",
      [id]
    );
    if (data[0].affectedRows) {
      res.status(200).json({
        status: true,
        message: "Deleted successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "failed to delete",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const updatebyidenquirysustainabilitystatus = async (req, res) => {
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
      "UPDATE sustainability set status=? where id = ? ",
      [status, id]
    );
    if (data[0].changedRows) {
      res.status(200).json({
        status: true,
        message: "data update sucessfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

module.exports = {
  getallsustainability,
  getbyidsustainability,
  createsustainability,
  updatebyidsustainability,
  deletebyidsustainability,
  updatebyidenquirysustainabilitystatus,
};
