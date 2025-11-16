document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Get input values
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("password");

    // Clear previous errors
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";

    let valid = true;

    // Name validation
    if (name.value.trim() === "") {
        document.getElementById("nameError").textContent = "Name required";
        valid = false;
    }

    // Email validation
    if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        document.getElementById("emailError").textContent = "Invalid email";
        valid = false;
    }

    // Password validation (at least 6 chars, one uppercase, one number)
    if (password.value.length < 6 ||
        !/[A-Z]/.test(password.value) ||
        !/\d/.test(password.value)) {
        document.getElementById("passwordError").textContent = "Min 6 chars, uppercase & number";
        valid = false;
    }

    if (valid) {
        let table = document.getElementById("usersTable").getElementsByTagName("tbody")[0];
        let row = table.insertRow();
        row.insertCell(0).textContent = name.value;
        row.insertCell(1).textContent = email.value;
        // Clear form
        name.value = "";
        email.value = "";
        password.value = "";
    }
});

// // Real-time validation (on blur)
// ["name","email","password"].forEach(function(id){
//     document.getElementById(id).addEventListener("blur",function(){
//         document.getElementById("registrationForm").dispatchEvent(new Event("submit",{cancelable:true,bubbles:false}));
//     });
// });
