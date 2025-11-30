const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOrderEmail = async (order, user) => {
  const itemsHtml = order.items.map(it =>
    `<li>${it.name} (${it.size}) x ${it.qty} — ₹${it.price} each</li>`
  ).join('');

  const html = `
    <h2>Thank you for your order, ${user.name}!</h2>
    <p><strong>Order ID:</strong> ${order._id}</p>
    <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString()}</p>
    <h3>Items:</h3>
    <ul>${itemsHtml}</ul>
    <h3>Total: ₹${order.totalPrice}</h3>
    <p>We will notify you when your order ships. Thank you for shopping with us!</p>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: `Order Confirmation - ${order._id}`,
    html
  };

  return transporter.sendMail(mailOptions);
};

module.exports = sendOrderEmail;
