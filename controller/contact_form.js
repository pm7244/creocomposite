const connection = require("../connection");
const { getIP } = require("../controller/clientIP");
const nodemailer = require("nodemailer"); 

const getallcontact_form = async (req, res) => {
  try {
    const data = await connection.query("select * from contact_form where status >=0");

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

const getbyidcontact_form = async (req, res) => {
  try {
    const { c_id } = req.params;
    if (!c_id) {
      res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "select * from contact_form where c_id  = ?",
      [c_id]
    );
    if (data[0][0]?.c_id) {
      return res.json({
        status: true,
        data: data[0],
      });
    } else {
      return res.json({
        status: false,
        message: "Id not present",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

// const createcontact_form = async (req, res) => {
//   try {
//     const clientIP = getIP(req);

//     const { name, email, phone, subject, status } = req.body;

//     const data = await connection.query(
//       "INSERT INTO contact_form (name,email,phone,subject,ip,status) VALUES (?,?,?,?,?,?)",
//       [name, email, phone, subject, clientIP, status]
//     );

//     res.status(200).json({
//       status: true,
//       data: data[0],
//       ip: clientIP,
//     });
//   } catch (error) {
//     res.json({
//       error: error.message,
//     });
//   }
// };

// const createcontact_form = async (req, res) => {
//   try {
//     const clientIP = getIP(req);

//     const { name, email, phone, subject, status } = req.body;

//     // 1. Save to DB
//     const data = await connection.query(
//       "INSERT INTO contact_form (name,email,phone,subject,ip,status) VALUES (?,?,?,?,?,?)",
//       [name, email, phone, subject, clientIP, status]
//     );

//     // 2. Setup Nodemailer transporter
//     const transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",   // or your SMTP server
//       port: 587,
//       secure: false,
//       auth: {
//         user: "your-email@gmail.com",   // 🔹 your email
//         pass: "your-app-password",      // 🔹 app password (not normal password)
//       },
//     });

//     // 3. Define email content
//     const mailOptions = {
//       from: `"Website Contact" <your-email@gmail.com>`,
//       to: "your-email@gmail.com",  // 🔹 where you want to receive form submissions
//       subject: "New Contact Form Submission",
//       html: `
//         <h3>New Contact Form Submission</h3>
//         <p><strong>Name:</strong> ${name}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone}</p>
//         <p><strong>Message:</strong> ${subject}</p>
//         <p><strong>IP:</strong> ${clientIP}</p>
//       `,
//     };

//     // 4. Send email
//     await transporter.sendMail(mailOptions);

//     res.status(200).json({
//       status: true,
//       message: "Contact form submitted successfully and email sent",
//       data: data[0],
//       ip: clientIP,
//     });
//   } catch (error) {
//     res.status(500).json({
//       status: false,
//       error: error.message,
//     });
//   }
// };



const createcontact_form = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { name, email, phone, subject } = req.body;
    const status = 1; // default

    // ===== Validation =====
    if (!name || !email || !phone || !subject) {
      return res.status(400).json({
        status: false,
        message: "Name, email, phone, and subject are required."
      });
    }

    // Simple email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Invalid email format."
      });
    }

    // Phone validation (must be 10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        status: false,
        message: "Phone number must be 10 digits."
      });
    }

    // ===== Insert into DB =====
    const [result] = await connection.query(
      "INSERT INTO contact_form (name, email, phone, subject, ip, status) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, phone, subject, clientIP, status]
    );

    // ===== Send Email =====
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
      subject: "New Contact Enquiry Received",
      text: `A new contact enquiry has been submitted:

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}
Client IP: ${clientIP}
`
    };

    await transporter.sendMail(mailOptions);

    // ===== Response =====
    res.status(200).json({
      status: true,
      message: "Contact Enquiry submitted successfully.",
      insertId: result.insertId,
      ip: clientIP
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Internal server error. Please try again later.",
      error: error.message
    });
  }
};




const deletebyidcontact_form = async (req, res) => {
  try {
     const clientIP = getIP(req);
     
      const { c_id } = req.params
      if (!c_id ) {
          res.status(404).json({
              status:false,
              message:"id not found"
          })
      }

      const data = await connection.query("update contact_form set status=-1 WHERE c_id=?", [c_id ]);

      if (data[0].affectedRows) {
          return res.json({
              status: true,
              ip:clientIP,
              message: " Deleted successfully"
          });
      }
       else {
          return res.json({
              status: false,
              message: "Failed to delete"
          })
      }
  } catch (error) {
      res.json({
          status:false,
          error: error.message
      })
  }
}



const updatebyidcontact_form = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { c_id } = req.params;
    if (!c_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const { name, email, phone, subject, status } = req.body;

    const data = await connection.query(
      "UPDATE contact_form SET name=?, email=?, phone=?, subject=?, ip=?, status=? WHERE c_id=?",
      [name, email, phone, subject, clientIP, status, c_id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        data: data[0],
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
}

const updatebyidassociatecontact_formtatus = async (req, res) => {
  try {
    const { c_id } = req.params;
    if (!c_id) {
      res.status(404).json({
        status: false,
        message: "id not found",
      });
    }
    const { status } = req.body;
    const data = await connection.query(
      "update contact_form set status=? where c_id=?",
      [status, c_id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "data Update successfully",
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
  getallcontact_form,
  getbyidcontact_form,
  createcontact_form,
  updatebyidcontact_form,
  deletebyidcontact_form,
  updatebyidassociatecontact_formtatus,
};
