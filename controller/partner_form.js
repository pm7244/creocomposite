const connection = require("../connection");
const { getIP } = require("../controller/clientIP");
const nodemailer = require("nodemailer");

// ================= GET ALL =================
const getallpartner_form = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT * FROM partner_form WHERE status >= 0");
    if (rows.length > 0) {
      res.status(200).json({ status: true, data: rows, message: "get all post" });
    } else {
      res.status(404).json({ status: false, message: "Record not found" });
    }
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

// ================= GET BY ID =================
const getbyidpartner_form = async (req, res) => {
  try {
    const { p_id } = req.params;
    if (!p_id) {
      return res.status(404).json({ status: false, message: "id not found" });
    }

    const [rows] = await connection.query("SELECT * FROM partner_form WHERE p_id = ?", [p_id]);
    if (rows.length > 0) {
      return res.json({ status: true, data: rows[0] });
    } else {
      return res.json({ status: false, message: "Id not present" });
    }
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

// ================= CREATE =================
const createpartner_form = async (req, res) => {
  try {
    // console.log('=== PARTNER FORM SUBMISSION ===');
    // console.log('Request body:', req.body);
    
    const clientIP = getIP(req);
    const { name, email, phone, company_name, service_list, subject, message } = req.body;
    const status = 1;



    // Validation
    if (!name || !email || !phone || !company_name || !service_list || !subject || !message) {
      console.log('Validation failed - missing fields');
      return res.status(400).json({ status: false, message: "All fields are required." });
    }

  
    const [result] = await connection.query(
      "INSERT INTO partner_form (name, email, phone, comapny_name, service_list, subject, message, status, ip) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [name, email, phone, company_name, service_list, subject, message, status, clientIP]
    );


    console.log('Attempting to send email...');
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER || "info@creocomposites.com",
        pass: process.env.EMAIL_PASS || "acbfstxjsnctvqge"
      }
    });

    const mailOptions = {
      from: `"Creo Composites" <${process.env.EMAIL_USER || "info@creocomposites.com"}>`,
      to: "info@creocomposites.com",
      subject: "New Partner Form Submission",
      html: `
        <h3>New Partner Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company_name}</p>
        <p><strong>Service:</strong> ${service_list}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>IP:</strong> ${clientIP}</p>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully');
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
    }

    console.log('Sending success response...');
    res.status(200).json({
      status: true,
      message: "Enquiry submitted successfully.",
      insertId: result.insertId,
      ip: clientIP
    });
    console.log('Response sent successfully');

  } catch (error) {
    console.error('=== PARTNER FORM ERROR ===');
    console.error('Error details:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({ status: false, message: "Internal server error", error: error.message });
  }
};

// ================= UPDATE =================
const updatebyidpartner_form = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { p_id } = req.params;
    const { name, email, phone, company_name, service_list, subject, message, status } = req.body;

    if (!p_id) {
      return res.status(404).json({ status: false, message: "id not found" });
    }

    const [result] = await connection.query(
      "UPDATE partner_form SET name=?, email=?, phone=?, comapny_name=?, service_list=?, subject=?, message=?, ip=?, status=? WHERE p_id=?",
      [name, email, phone, company_name, service_list, subject, message, clientIP, status, p_id]
    );

    if (result.affectedRows) {
      return res.json({ status: true, message: "Updated successfully", ip: clientIP });
    } else {
      return res.json({ status: false, message: "Failed to update" });
    }
  } catch (error) {
    res.json({ error: error.message });
  }
};


// ================= DELETE (soft) =================
const deletebyidpartner_form = async (req, res) => {
  try {
    const { p_id } = req.params;
    const clientIP = getIP(req);

    const [result] = await connection.query("UPDATE partner_form SET status=-1 WHERE p_id=?", [p_id]);

    if (result.affectedRows) {
      return res.json({ status: true, message: "Deleted successfully", ip: clientIP });
    } else {
      return res.json({ status: false, message: "Failed to delete" });
    }
  } catch (error) {
    res.json({ status: false, error: error.message });
  }
};

// ================= UPDATE STATUS ONLY =================
const updatebyidassociatepartner_formstatus = async (req, res) => {
  try {
    const { p_id } = req.params;
    const { status } = req.body;

    const [result] = await connection.query("UPDATE partner_form SET status=? WHERE p_id=?", [status, p_id]);

    if (result.affectedRows) {
      return res.json({ status: true, message: "Status updated successfully" });
    } else {
      return res.json({ status: false, message: "Failed to update" });
    }
  } catch (error) {
    res.json({ error: error.message });
  }
};

module.exports = {
  getallpartner_form,
  getbyidpartner_form,
  createpartner_form,
  updatebyidpartner_form,
  deletebyidpartner_form,
  updatebyidassociatepartner_formstatus,
};