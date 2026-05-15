function payment() {

    console.log("Payment Successful");
}

function bookTicket(callback) {

    console.log("Ticket Booked");

    callback();
}

bookTicket(payment);