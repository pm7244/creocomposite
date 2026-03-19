const connection = require("../connection");
const { getIP } = require("../controller/clientIP");
const nodemailer = require("nodemailer"); 

const multer = require("multer");
const path = require("path");
const fs = require("fs");



// -------------------- Multer Setup --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, "../upload/resumes");
    // Ensure directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Sanitize the original filename to remove special characters
    const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniqueName = `${Date.now()}_${sanitizedName}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed'), false);
    }
  }
});



const getallteam_form = async (req, res) => {
  try {
    const [rows] = await connection.query(
      "SELECT * FROM team_form WHERE status >= 0"
    );

    if (rows.length > 0) {
      // Map resume to resume_path for frontend compatibility
      const formattedRows = rows.map(row => ({
        ...row,
        resume_path: row.resume ? `upload/resumes/${row.resume}` : null,
        // Keep original resume field for backward compatibility
      }));

      res.status(200).json({
        status: true,
        data: formattedRows,
        message: "Team form records fetched successfully."
      });
    } else {
      res.status(404).json({
        status: false,
        message: "No records found."
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Internal server error.",
      error: error.message
    });
  }
};


const getbyidteam_form = async (req, res) => {
  try {
    const { t_id } = req.params;
    if (!t_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "select * from team_form where t_id  = ?",
      [t_id]
    );
    if (data[0][0]?.t_id) {
      const formData = {
        ...data[0][0],
        resume_path: data[0][0].resume ? `upload/resumes/${data[0][0].resume}` : null,
      };
      return res.json({
        status: true,
        data: [formData],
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




const createteam_form = async (req, res) => {
  try {
    console.log('=== TEAM FORM SUBMISSION ===');
    console.log('Request body:', req.body);
    console.log('Request file:', req.file);
    
    const clientIP = getIP(req);
    const { name, email, phone, message } = req.body;
    const resume = req.file ? req.file.filename : null;
    const subject = message || ''; // Map message to subject for database
    const status = 1; // default ACTIVE

    console.log('Parsed data:', { name, email, phone, resume, subject, clientIP, status });

if (!name || !email || !phone || !resume) {
  console.log('Missing required fields:', { name, email, phone, resume });
  return res.status(400).json({
    status: false,
    message: "Name, email, phone, and resume are required."
  });
}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Invalid email format."
      });
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        status: false,
        message: "Phone number must be 10 digits."
      });
    }

    // ===== Insert into DB =====
    console.log('Attempting database insert...');
    const [result] = await connection.query(
      "INSERT INTO team_form (name, email, phone, resume, subject, ip, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, email, phone, resume, subject, clientIP, status]
    );
    console.log('Database insert successful:', result.insertId);

    // ===== Send Response IMMEDIATELY (Fast Response) =====
    console.log('Sending success response...');
    res.status(200).json({
      status: true,
      message: "Application submitted successfully! We will contact you soon.",
      data: {
        id: result.insertId,
        name: name,
        email: email
      }
    });
    console.log('Response sent successfully - email will be sent in background');

    // ===== Send Email in Background (Non-blocking) =====
    setImmediate(() => {
      (async () => {
        try {
          console.log('📧 Sending email in background...');
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: process.env.EMAIL_USER || "pm7244875@gmail.com",
              pass: process.env.EMAIL_PASS || "imdvvhhckyvaxkbe"
            }
          });

          // Prepare resume attachment
          const resumePath = req.file ? path.join(__dirname, "../upload/resumes", req.file.filename) : null;
      
      const mailOptions = {
        from: `"Creo Team Form" <${process.env.EMAIL_USER || "pm7244875@gmail.com"}>`,
        to: process.env.NOTIFY_EMAIL || "pm7244875@gmail.com",
        subject: `New Team Form Submission - ${name}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
              .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
              .field { margin-bottom: 15px; padding: 10px; background-color: white; border-left: 4px solid #4CAF50; }
              .field-label { font-weight: bold; color: #555; }
              .field-value { color: #333; margin-top: 5px; }
              .footer { background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 5px 5px; }
              .attachment-notice { background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 10px; margin-top: 15px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>🎯 New Team Form Submission</h2>
              </div>
              <div class="content">
                <div class="field">
                  <div class="field-label">👤 Name:</div>
                  <div class="field-value">${name}</div>
                </div>
                
                <div class="field">
                  <div class="field-label">📧 Email:</div>
                  <div class="field-value"><a href="mailto:${email}">${email}</a></div>
                </div>
                
                <div class="field">
                  <div class="field-label">📱 Phone Number:</div>
                  <div class="field-value">${phone}</div>
                </div>
                
                ${subject ? `
                <div class="field">
                  <div class="field-label">💬 Message:</div>
                  <div class="field-value">${subject}</div>
                </div>
                ` : ''}
                
                <div class="field">
                  <div class="field-label">📄 Resume Filename:</div>
                  <div class="field-value">${resume}</div>
                </div>
                
    
                
                <div class="field">
                  <div class="field-label">📅 Submission Date:</div>
                  <div class="field-value">${new Date().toLocaleString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit',
                    hour12: true
                  })}</div>
                </div>
                
                ${resume ? `
                <div class="attachment-notice">
                  <strong>📎 Resume Attached:</strong> The candidate's resume is attached to this email as a PDF/DOC file. You can download it directly from this email.
                </div>
                ` : ''}
              </div>
              <div class="footer">
                <p>This email was automatically generated from your website's Team Form.</p>
                <p>Creo - Team Application System</p>
              </div>
            </div>
          </body>
          </html>
        `,
        text: `New Team Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${subject || 'No message provided'}
Resume: ${resume}
Client IP: ${clientIP}
Submission Date: ${new Date().toLocaleString()}

${resume ? 'Resume is attached to this email.' : 'No resume attached.'}
`,
        attachments: resume ? [{
          filename: `${name.replace(/[^a-zA-Z0-9]/g, '_')}_Resume${path.extname(req.file.originalname)}`,
          path: resumePath,
          contentType: req.file.mimetype
        }] : []
      };

      // Send email in background (non-blocking)
      await transporter.sendMail(mailOptions);
      console.log('✅ Background email sent successfully with resume attachment');
        } catch (emailError) {
          console.error('❌ Background email sending failed:', emailError.message);
          // Email failure doesn't affect user experience since response already sent
        }
      })();
    });

  } catch (error) {
    console.error('=== TEAM FORM ERROR ===');
    console.error('Error details:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({
      status: false,
      message: "Internal server error. Please try again later.",
      error: error.message
    });
  }
};



const updatebyidteam_form = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { t_id } = req.params;
    if (!t_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const { name, email, phone, resume, subject, status } = req.body;  // Added resume

    const [data] = await connection.query(
      "UPDATE team_form SET name=?, email=?, phone=?, resume=?, subject=?, ip=?, status=? WHERE t_id=?",
      [name, email, phone, resume, subject, clientIP, status, t_id]
    );

    if (data.changedRows) {
      return res.json({
        status: true,
        data,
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







const deletebyidteam_form = async (req, res) => {
  try {
     const clientIP = getIP(req);
     
      const { t_id } = req.params;
      if (!t_id) {
          return res.status(404).json({
              status: false,
              message: "id not found"
          });
      }

      const data = await connection.query("update team_form set status=-1 WHERE t_id=?", [t_id ]);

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
          });
      }
  } catch (error) {
      return res.json({
          status: false,
          error: error.message
      });
  }
}




const updatebyidassociateteam_formtatus = async (req, res) => {
  try {
    const { t_id } = req.params;
    if (!t_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }
    const { status } = req.body;
    const data = await connection.query(
      "update team_form set status=? where t_id=?",
      [status, t_id]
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
    return res.json({
      error: error.message,
    });
  }
};

module.exports = {
  getallteam_form,
  getbyidteam_form,
  createteam_form,
  updatebyidteam_form,
  deletebyidteam_form,
  updatebyidassociateteam_formtatus,
  upload, // Export the multer upload middleware
};