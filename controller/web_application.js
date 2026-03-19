const connection = require("../connection");
const { getIP } = require("./clientIP");

const getallwebapplication = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from web_application where status >=0"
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

const getbyidwebapplication = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "select * from web_application where id = ?",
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

const createwebapplication = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {
      cover_img,
      breadcrumb,
      application_title,
      application_des,
      table_title,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const data = await connection.query(
      `INSERT INTO web_application 
      (cover_img, breadcrumb, application_title, application_des, table_title, meta_title, meta_des, status, ip) 
      VALUES (?,?,?,?,?,?,?,?,?)`,
      [
        cover_img,
        breadcrumb,
        application_title,
        application_des,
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

const updatebyidwebapplication = async (req, res) => {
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
      application_title,
      application_des,
      table_title,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const data = await connection.query(
      `UPDATE web_application 
       SET cover_img=?, breadcrumb=?, application_title=?, application_des=?, table_title=?, meta_title=?, meta_des=?, status=?, ip=? 
       WHERE id=?`,
      [
        cover_img,
        breadcrumb,
        application_title,
        application_des,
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
    res.json({
      error: error.message,
    });
  }
};


const deletebyidwebapplication = async (req, res) => {
  try {
      const { id } = req.params
      if (!id) {
          res.status(404).json({
              status:false,
              message:"ID not found"
          })
      }

      const data = await connection.query("update web_application set status=-1 WHERE id=?", [id]);

      if (data[0].affectedRows) {
          return res.json({
              status: true,
              message: " Deleted successfully"
          });
      } else if (data[0].affectedRows === 0) {
          return res.status(404).json({
              status: false,
              message: "Wrong ID"
          });
      }else {
          return res.json({
              status: false,
              message: "Failed to delete"
          })
      }
  } catch (error) {
      res.json({
          status: false,
          error: error.message
      })
  }
}

const updatebyidwebapplicationstatus = async (req, res) => {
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
      "update web_application set status=? where id=?",
      [status, id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "status updated successfully",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.json({
      error: error.message,
    });
  }
};

module.exports = {
  getallwebapplication,
  getbyidwebapplication,
  createwebapplication,
  updatebyidwebapplication,
  deletebyidwebapplication,
  updatebyidwebapplicationstatus,
};
