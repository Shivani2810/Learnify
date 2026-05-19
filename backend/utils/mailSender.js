const nodemailer = require("nodemailer");

// function for sending otp in email

const mailSender = async (email, title, body) => {

    try {

        // transporter creation

        let transporter = nodemailer.createTransport({

            host: process.env.MAIL_HOST,

            auth: {

                user: process.env.MAIL_USER,

                pass: process.env.MAIL_PASS,

            }

        });

        // send mail

        let info = await transporter.sendMail({

            from: "Learnify",

            to: `${email}`,

            subject: `${title}`,

            html: `${body}`

        });

        console.log(info);

        return info;

    }

    catch(error) {

        console.log(error.message);

    }

}

module.exports = mailSender;