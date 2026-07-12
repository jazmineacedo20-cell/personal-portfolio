document.getElementById("contactForm")?.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    if(name==="" || email==="" || message===""){

        document.getElementById("result").innerHTML="Please complete all fields.";

        document.getElementById("result").style.color="red";

    }

    else{

        document.getElementById("result").innerHTML="Thank you! Your message has been sent.";

        document.getElementById("result").style.color="green";

    }

});

const greeting = document.getElementById("greeting");

if(greeting){

    let hour = new Date().getHours();

    if(hour < 12){

        greeting.innerHTML = "Good Morning! Welcome to My Portfolio";

    }

    else if(hour < 18){

        greeting.innerHTML = "Good Afternoon! Welcome to My Portfolio";

    }

    else{

        greeting.innerHTML = "Good Evening! Welcome to My Portfolio";

    }

}