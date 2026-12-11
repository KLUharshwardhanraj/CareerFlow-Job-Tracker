const Application = require('../models/Application');
const nodemailer = require('nodemailer');

exports.getApplications = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.search) {
      const search = new RegExp(req.query.search, 'i');
      filter.$or = [{ company: search }, { role: search }];
    }

    const applications = await Application.find(filter);
    res.json(applications);
  } catch (error) {
    next(error);
  }
};

exports.createApplication = async (req, res, next) => {
  try {
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

exports.updateApplication = async (req, res, next) => {
  try {
    const allowedFields = [
      'company',
      'role',
      'status',
      'workMode',
      'location',
      'jobUrl',
      'notes',
      'studentName',
      'studentEmail',
    ];
    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json(application);
  } catch (error) {
    next(error);
  }
};

exports.deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json({ message: 'Application deleted' });
  } catch (error) {
    next(error);
  }
};

exports.sendStatusEmail = async (req, res, next) => {
  try {
    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPass = process.env.EMAIL_PASS?.trim();
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (req.body.studentEmail !== undefined) {
      application.studentEmail = String(req.body.studentEmail).trim();
    }
    if (req.body.studentName !== undefined) {
      application.studentName = String(req.body.studentName).trim();
    }

    const recipientEmail = application.studentEmail?.trim();
    if (!recipientEmail) {
      return res.status(400).json({ message: 'Student email is required' });
    }

    await application.save();

    let transporter;
    let previewUrl = null;

    if (emailUser && emailPass) {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      });
      console.log(`Sending via Gmail SMTP as ${emailUser}...`);
    } else {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const studentName = application.studentName || 'Student';
    const subject =
      typeof req.body.subject === 'string' && req.body.subject.trim()
        ? req.body.subject.trim()
        : `Application Status Update: ${application.role} at ${application.company}`;
    const text =
      typeof req.body.message === 'string' && req.body.message.trim()
        ? req.body.message
        : `Hello ${studentName},\n\nYour application status for ${application.role} at ${application.company} is now ${application.status}.\n\nCareerFlow`;
    const html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => `<p>${line}</p>`)
      .join('');

    let info;
    try {
      info = await transporter.sendMail({
        from: emailUser
          ? `"CareerFlow" <${emailUser}>`
          : transporter.options?.auth?.user,
        to: recipientEmail,
        subject,
        text,
        html,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: error.message });
    }

    if (!emailUser) {
      previewUrl = nodemailer.getTestMessageUrl(info);
    }

    application.emailSent = true;
    application.lastEmailSentAt = new Date();
    await application.save();

    res.json({ application, previewUrl });
  } catch (error) {
    next(error);
  }
};
