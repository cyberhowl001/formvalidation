function whatsapp(){
    var surname = document.getElementById("surname").value;
    var firstname =  document.getElementById("firstname").value;
   var racename = document.getElementById("racename").value;
    var  dob = document.getElementById("dob").value;
    var  registration =  document.getElementById("registration-date").value;
    var  message = document.getElementById("message").value;
    var  phonenumber = document.getElementById("phone-number").value;
    var  email = document.getElementById("email").value;
    var  nationality = document.getElementById("nationality").value;
    var  photo = document.getElementById("photo").value;


    var url = "https://wa.me/7036647594?text="
    +"Surname :*"+surname+"%0a"
    +"First name :*"+firstname+"%0a"
    +"Race Name :*"+racename+"%0a"
    +"Date of Birth :*"+dob+"%0a"
    +"Registration Date :*"+registration+"%0a"
    +"Message :*"+message+"%0a"
    +"Phone Number :*"+phonenumber+"%0a"
    +"Email :*"+email+"%0a"
    +"Nationality :*"+nationality+"%0a"
    +"Photo :*"+photo;

    window.open(url, "_blank").focus();
};
function rating(){
    var comment = document.getElementById("rating").value;

    var url = "https://wa.me/7036647594?text="
    +"Rating : "+comment;

    window.open(url, "_blank").focus();
};

function tire(){
    var x = document.getElementById("tireDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}

function driver(){
    var x = document.getElementById("driverDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}
function engine(){
    var x = document.getElementById("engineDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}

function front(){
    var x = document.getElementById("frontDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}

function wing(){
    var x = document.getElementById("wingDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}


