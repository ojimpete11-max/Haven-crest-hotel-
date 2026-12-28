
// GET THE BOOKING FORM
const bookingForm = document.querySelector("#bookingForm");

// LISTEN FOR FORM SUBMISSION
bookingForm.addEventListener("submit", function(event) {

    // PREVENT PAGE RELOAD
    event.preventDefault();

    // GET CUSTOMER INFORMATION
    const name = document.querySelector("#name").value;
    const checkIn = document.querySelector("#checkIn").value;
    const checkOut = document.querySelector("#checkOut").value;
    const roomType = document.querySelector("#roomType").value;

    // CHECK THAT ALL FIELDS ARE FILLED
    if (!name || !checkIn || !checkOut || !roomType) {
        alert("Please fill in all booking details.");
        return;
    }

    // CHECK DATE ORDER
    if (checkOut <= checkIn) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    // DISPLAY BOOKING MESSAGE
    alert(
        "Thank you, " + name +
        "! Your booking request for a " +
        roomType + " room has been received."
    );

    // CLEAR FORM
    bookingForm.reset();
});

