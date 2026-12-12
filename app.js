/*
those are the variables of the asides and the iframe to 
*/

var dis = "none";
document.getElementById("frm").style.display = dis;

var dis2 = "block";
var dis3 = "block";

//this is the function that will make the iframe appear and disappear when the button is clicked
function frm() {
    console.log("frm clicked");
    if (dis === "none") {
        document.getElementById("frm").style.display = "block";
        document.getElementById("aside1").style.display = "none";
        document.getElementById("aside22").style.display = "none";
        dis = "block";
    }
    else {
        document.getElementById("frm").style.display = "none";
        document.getElementById("aside1").style.display = "block";
        document.getElementById("aside22").style.display = "block"; 
        dis = "none";
    }
}