document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const service = document.getElementById("service").value;

  const confirmation = `
    <h3>Thank you, ${name}!</h3>
    <p>Your appointment for <strong>${service}</strong> is booked on <strong>${date}</strong> at <strong>${time}</strong>.</p>
    <p>We’ll send a confirmation to <strong>${email}</strong>.</p>
  `;

  document.getElementById("confirmation").innerHTML = confirmation;
  document.getElementById("bookingForm").reset();
});