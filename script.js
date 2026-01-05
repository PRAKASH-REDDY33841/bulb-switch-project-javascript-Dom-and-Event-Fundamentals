function switchOn(){
   document.getElementById("bulbImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png" ;
   document.getElementById("offButton").style.border = "none";
   
   document.getElementById("onButton").style.border = "2px solid white";

   document.getElementById("catImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png"

   document.getElementById("onButton").style.backgroundColor = "green";
   document.getElementById("offButton").style.backgroundColor = "#cbd2d9";

   document.getElementById("switchStatus").textContent = "Switched On";
}

function switchOff(){
    document.getElementById("bulbImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
      document.getElementById("offButton").style.border = "2px solid white";
      document.getElementById("onButton").style.border = "none";
      document.getElementById("catImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
      document.getElementById("offButton").style.backgroundColor = "red";
      document.getElementById("onButton").style.backgroundColor = "#cbd2d9";

      document.getElementById("switchStatus").textContent = "Switched Off";
}