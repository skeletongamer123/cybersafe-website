function handleSubmit(event) {
  event.preventDefault();
  document.getElementById("formMsg").innerText = "Message sent successfully!";
  return false;
}