// var books = [
//     "Harry Potter",
//     "The Alchemist",
//     "Atomic Habits",
//     "Rich Dad Poor Dad",
//     "The Hobbit",
//     "Matilda",
//     "The Secret",
//     "Sherlock Holmes"
// ];

// while (true) {

//     var choice = Number(prompt(
//         "1. Issue Book\n" +
//         "2. Return Book\n" +
//         "3. Search Book\n" +
//         "4. Show All Books\n" +
//         "5. Exit"
//     ));

//     if (choice === 1) {

//         var book = prompt("Enter book name to issue:");

//         var found = false;

//         for (var i = 0; i < books.length; i++) {

//             if (books[i].toLowerCase() === book.toLowerCase()) {

//                 books.splice(i, 1);
//                 found = true;

//                 alert("Book Issued Successfully");
//                 break;
//             }
//         }

//         if (found === false) {
//             alert("Book Not Available");
//         }
//     }

//     else if (choice === 2) {

//         var book = prompt("Enter book name to return:");

//         books.push(book);

//         alert("Book Returned Successfully");
//     }


//     else if (choice === 3) {

//         var book = prompt("Enter book name to search:");

//         var found = false;

//         for (var i = 0; i < books.length; i++) {

//             if (books[i].toLowerCase() === book.toLowerCase()) {

//                 found = true;
//                 break;
//             }
//         }

//         if (found === true) {
//             alert("Book Exists");
//         }
//         else {
//             alert("Book Not Found");
//         }
//     }

//     else if (choice === 4) {

//         var result = "Available Books:\n";

//         for (var i = 0; i < books.length; i++) {

//             result = result + books[i] + "\n";
//         }

//         alert(result);
//     }


//     else if (choice === 5) {

//         alert("Thank you for using the Library System!");
//         break;
//     }

//     else {
//         alert("Invalid Choice");
//     }
// }



// Q2

// var secretNumber = Math.floor(Math.random() * 20) + 1;
// var maxAttempts = 5;
// var attempts = 0;
// var won = false;

// for (var i = 1; i <= maxAttempts; i++) {
//     var guess = Number(prompt(
//         "Lucky Draw Game\n" +
//         "Guess a number between 1 and 20\n" +
//         "Attempt " + i + " of " + maxAttempts + ":"
//     ));

//     attempts++;

//     if (guess === secretNumber) {
//         won = true;
//         alert(
//             "Congratulations! You Won.\n" +
//             "Attempts used: " + attempts
//         );
//         break;
//     } else if (i < maxAttempts) {
//         alert("Wrong guess! Chances left: " + (maxAttempts - i));
//     }
// }

// if (won === false) {
//     alert(
//         "Better Luck Next Time.\n" +
//         "Correct number: " + secretNumber + "\n" +
//         "Attempts used: " + attempts
//     );
// }



// Q3

// var availableSeats = [];
// for (var i = 1; i <= 15; i++) {
//     availableSeats.push(i);
// }

// var bookedSeats = [];

// function getSeatStatus() {
//     var availableText = availableSeats.length > 0 ? availableSeats.join(", ") : "None";
//     var bookedText = bookedSeats.length > 0 ? bookedSeats.join(", ") : "None";
//     return "Available Seats: " + availableText + "\nBooked Seats: " + bookedText;
// }

// function askSeatNumber(message) {
//     var input = prompt(message);
//     if (input === null) {
//         return null;
//     }

//     var seatNumber = Number(input);
//     if (isNaN(seatNumber) || seatNumber < 1 || seatNumber > 15 || seatNumber % 1 !== 0) {
//         alert("Invalid Seat Number. Please enter a number between 1 and 15.");
//         return null;
//     }

//     return seatNumber;
// }

// function transferSeat(seatNumber, fromSeats, toSeats) {
//     var index = fromSeats.indexOf(seatNumber);
//     if (index === -1) {
//         return false;
//     }

//     fromSeats.splice(index, 1);
//     toSeats.push(seatNumber);
//     toSeats.sort(function (a, b) {
//         return a - b;
//     });
//     return true;
// }

// while (true) {
//     var menuInput = prompt(
//         "School Bus Management System\n" +
//         "1. Book Seat\n" +
//         "2. Cancel Booking\n" +
//         "3. Show Available Seats\n" +
//         "4. Exit"
//     );

//     if (menuInput === null) {
//         break;
//     }

//     var choice = Number(menuInput);

//     if (choice === 1) {
//         var seatToBook = askSeatNumber("Enter seat number to book (1-15):");
//         if (seatToBook === null) {
//             continue;
//         }

//         if (transferSeat(seatToBook, availableSeats, bookedSeats)) {
//             alert("Seat " + seatToBook + " Booked Successfully.\n\n" + getSeatStatus());
//         } else {
//             alert("Seat Already Booked.");
//         }
//     } else if (choice === 2) {
//         var seatToCancel = askSeatNumber("Enter seat number to cancel (1-15):");
//         if (seatToCancel === null) {
//             continue;
//         }

//         if (transferSeat(seatToCancel, bookedSeats, availableSeats)) {
//             alert("Booking Cancelled for Seat " + seatToCancel + ".\n\n" + getSeatStatus());
//         } else {
//             alert("Seat Not Booked.");
//         }
//     } else if (choice === 3) {
//         alert(getSeatStatus());
//     } else if (choice === 4) {
//         alert("Thank you for using the School Bus Management System!");
//         break;
//     } else {
//         alert("Invalid Choice");
//     }
// }


