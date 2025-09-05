let modebtn = document.querySelector("mode");
let currentmode = "light";
modebtn.addeventlistenr("click," () => {
    if (currentmode === "light") {
        currentmode = "drak";
document.querySelector("body").style.backgroundColor = "black";

    }
    else {
        currentmode="light";
        document.querySelector("body").style.backgroundColor = "white";

    }
    console.log(currentmode);

});