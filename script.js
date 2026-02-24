
    function showAlert() {
      alert("Food is ready.");
    }
   

     function submitMessage(){
        alert("Submitted your precious feedback and Thank you please visit again.");
     }




   function submitMessage() {
     const textarea = document.getElementById("message");

     if (textarea.value.trim() === "") {
      alert("Please enter a message.");
     } else {
       textarea.value = ""; // clear textarea
        alert("Your message was submitted successfully.");
     }
  }






























// reservation script

document.getElementById("reservationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Reservation submitted successfully!");
});




    // Automatically update copyright year
document.getElementById("year").textContent = new Date().getFullYear();




// Optional: close mobile menus or add active link logic later
document.querySelectorAll('.footer a').forEach(link => {
  link.addEventListener('click', () => {
    console.log('Navigating to section:', link.getAttribute('href'));
  });
});
