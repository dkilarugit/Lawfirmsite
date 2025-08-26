document.getElementById('enquiryForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('formResponse').innerHTML =
    "<p style='color:green;font-weight:bold;'>Thank you for your enquiry! We'll contact you soon.</p>";
  this.reset();
});
