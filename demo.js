function scrollToSection(id) {
document.getElementById(id).scrollIntoView({
behavior: "smooth"
});
}
function submitForm() {
const name = document.getElementById("name").value;
const status = document.getElementById("formStatus");
status.innerText = `Thanks ${name}! Your message has been sent successfully.`;
status.style.color = "green";
// Clear form
document.getElementById("name").value = "";
document.getElementById("email").value = "";
document.getElementById("message").value = "";
return false; // prevent page refresh
}