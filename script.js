const form = document.querySelector("#reportButton")

form.addEventListener("click", function(e) {
    e.preventDefault()
    const username = document.querySelector("#username").value
    const email = document.querySelector("#email").value
    const phoneNumber = document.querySelector("#telephone").value
    const age = document.querySelector("#age").value
    const bugReport = document.querySelector("#bugReport").value

    if (username.length <= 1){
        document.querySelector("#username").style.borderColor = "red"
        alert("Username must be more than 1 digit")
        return
    }
    else{
        document.querySelector("#username").style.border = "1.5px solid #e2e8f0"
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)){
        document.querySelector("#email").style.borderColor = "red"
        alert("Invalid mail!")
        return
    }
    else{
        document.querySelector("#email").style.border = "1.5px solid #e2e8f0"
    }
    if ((age < 0 || age > 120) || age.length == 0){
        document.querySelector("#age").style.borderColor = "red"
        alert("Age cannot be more than 120 or less then 0")
        return
    }
    else{
        document.querySelector("#age").style.border = "1.5px solid #e2e8f0"
    }
    const phoneNumberPattern = /^\d+$/
    if (!phoneNumberPattern.test(phoneNumber) || phoneNumber.length < 10){
        document.querySelector("#telephone").style.borderColor = "red"
        alert("Invalid phone number")
        return
    }
    else{
        document.querySelector("#telephone").style.border = "1.5px solid #e2e8f0"
    }
    if (bugReport.length < 10){
        document.querySelector("#bugReport").style.borderColor = "red"
        alert("The report is too short")
        return
    }
    else{
        document.querySelector("#bugReport").style.border = "1.5px solid #e2e8f0"
    }

    console.log(username)
    console.log(email)
    console.log(phoneNumber)
    console.log(age)
    console.log(bugReport)

    fetch("http://localhost:3000/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
            name: username, 
            email: email, 
            age: age, 
            phonenumber: phoneNumber, 
            message: bugReport 
        })
    })
    .then(res => res.text())
    .then(data => {
        console.log(username)
        console.log(email)
        console.log(phoneNumber)
        console.log(age)
        console.log(bugReport)
        alert("הנתונים נשלחו בהצלחה! תשובת השרת: " + data);
    })
    .catch(err => {
        console.error("שגיאה בשליחה:", err);
        alert("קרתה שגיאה בשליחת הנתונים לשרת.");
    });
})