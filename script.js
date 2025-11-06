// Simple form interactivity
document.getElementById('feedbackForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const responseMsg = document.getElementById('responseMsg');

  if (!name || !email || !message) {
    responseMsg.style.color = "red";
    responseMsg.textContent = "Please fill out all fields!";
    return;
  }

  responseMsg.style.color = "green";
  responseMsg.textContent = `Thank you, ${name}! Your feedback has been received.`;

  // Reset form fields
  document.getElementById('feedbackForm').reset();
});
