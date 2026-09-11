// Page open hote hi ye chalta hai
window.onload = function () {

    let correctPassword = "paras"; 
    let userPassword;
    while (true) {
        userPassword = prompt("Password daale:");

        if (userPassword === correctPassword) {
            alert("Right");
            break;
        } else {
            alert("please try again ");
        }
    }
};
