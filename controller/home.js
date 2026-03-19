const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallhome = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from web_home where status >= 0"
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

const getbyidhome = async (req, res) => {
  try {
    const { home_id } = req.params;
    if (!home_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "select * from web_home where home_id = ?",
      [home_id]
    );
    if (data[0][0]?.home_id) {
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
const createhome = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {
       home_video,   
      mv_image,
      title,
      history_title,
      history_des,
      mission_title,
      mission_des,
      vision_title,
      vision_des,
      Verticles_title,
      Verticles_des,
      Verticles_status,
      frp_title,
      frp_video,
      frp_image,
      frp_status,
      service_title,
      service_des,
      service_status,
      application_title,
      application_status,
      testimonials_title,
      testimonials_status,
      partners_title,
      partners_status,
      blog_title,
          // <-- new field
      status,
    } = req.body;

    const data = await connection.query(
      `INSERT INTO web_home (
       home_video,   
        mv_image,
        title,
        history_title,
        history_des,
        mission_title,
        mission_des,
        vision_title,
        vision_des,
        Verticles_title,
        Verticles_des,
        Verticles_status,
        frp_title,
        frp_video,
        frp_image,
        frp_status,
        service_title,
        service_des,
        service_status,
        application_title,
        application_status,
        testimonials_title,
        testimonials_status,
        partners_title,
        partners_status,
        blog_title,
           
        status,
        ip
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,

      [
        home_video,
        mv_image,
        title,
        history_title,
        history_des,
        mission_title,
        mission_des,
        vision_title,
        vision_des,
        Verticles_title,
        Verticles_des,
        Verticles_status,
        frp_title,
        frp_video,
        frp_image,
        frp_status,
        service_title,
        service_des,
        service_status,
        application_title,
        application_status,
        testimonials_title,
        testimonials_status,
        partners_title,
        partners_status,
        blog_title,
        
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


const updatebyidhome = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { home_id } = req.params;

    if (!home_id) {
      return res.status(400).json({
        status: false,
        message: "Id not present",
      });
    }

    const {
      title,
      history_title,
      history_des,
      mission_title,
      mission_des,
      vision_title,
      vision_des,
      Verticles_title,
      Verticles_des,
      Verticles_status,
      frp_title,
      frp_video,
      frp_image,
      frp_status,
      service_title,
      service_des,
      service_status,
      application_title,
      application_status,
      testimonials_title,
      testimonials_status,
      partners_title,
      partners_status,
      blog_title,
      home_video,   
      mv_image,     
      status,
    } = req.body;

    const data = await connection.query(
      `UPDATE web_home SET 
        title = ?, 
        history_title = ?, 
        history_des = ?, 
        mission_title = ?, 
        mission_des = ?, 
        vision_title = ?, 
        vision_des = ?, 
        Verticles_title = ?, 
        Verticles_des = ?, 
        Verticles_status = ?, 
        frp_title = ?, 
        frp_video = ?, 
        frp_image = ?, 
        frp_status = ?, 
        service_title = ?, 
        service_des = ?, 
        service_status = ?, 
        application_title = ?, 
        application_status = ?, 
        testimonials_title = ?, 
        testimonials_status = ?, 
        partners_title = ?, 
        partners_status = ?, 
        blog_title = ?, 
        home_video = ?,     
        mv_image = ?,      
        status = ?, 
        ip = ?
      WHERE home_id = ?`,

      [
        title,
        history_title,
        history_des,
        mission_title,
        mission_des,
        vision_title,
        vision_des,
        Verticles_title,
        Verticles_des,
        Verticles_status,
        frp_title,
        frp_video,
        frp_image,
        frp_status,
        service_title,
        service_des,
        service_status,
        application_title,
        application_status,
        testimonials_title,
        testimonials_status,
        partners_title,
        partners_status,
        blog_title,
        home_video,
        mv_image,
        status,
        clientIP,
        home_id,
      ]
    );

    if (data[0].changedRows) {
      return res.status(200).json({
        status: true,
        ip: clientIP,
        message: "Successfully updated",
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "No changes made or ID not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};


const deletebyidhome = async (req, res) => {
  try {
    const { home_id } = req.params;
    if (!home_id) {
      return res.status(400).json({
        status: false,
        message: "Id not present",
      });
    }

    const data = await connection.query(
      "update  web_home set status=-1 WHERE home_id=?",
      [home_id]
    );

    if (data[0].affectedRows) {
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

const updatebyidhomestatus = async (req, res) => {
  try {
    const { home_id } = req.params;
    if (!home_id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { status } = req.body;

    const data = await connection.query(
      "update web_home set status=? where home_id=?",
      [status, home_id]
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
  getallhome,
  getbyidhome,
  createhome,
  updatebyidhome,
  deletebyidhome,
  updatebyidhomestatus,
};
