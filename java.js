document.addEventListener("DOMContentLoaded", function () {
  runProgram();
});

async function runProgram() {
  let selected;
  let selectedID;
  let color;
  let active;
  let infoboks;

  // 1. Load svg map
  //------------------------------------------------------------------------------------

  let mySvg = await fetch("svgbaggrund.svg");
  let svg = await mySvg.text();

  document.querySelector("#baggrund").innerHTML = svg;

  // 2. find infobokse og skjul dem
  //------------------------------------------------------------------------------

  let info1 = document.querySelector("#baggrund #info1");
  let info2 = document.querySelector("#baggrund #info2");
  let info3 = document.querySelector("#baggrund #info3");
  let info4 = document.querySelector("#baggrund #info4");
  let info5 = document.querySelector("#baggrund #info5");

  info1.style.visibility = "hidden";
  info2.style.visibility = "hidden";
  info3.style.visibility = "hidden";
  info4.style.visibility = "hidden";
  info5.style.visibility = "hidden";

  // 3. Skift farve ved klik, og vis tekst
  //-----------------------------------------------------------------------

  document.querySelector("#baggrund #poi").addEventListener("click", function (evt) {
    clicked(evt);
  });

  //function clicked
  //--------------------------------------------------------------------

  function clicked(obj) {
    if (infoboks) {
      infoboks.style.visibility = "hidden";
    }
    // a. find det klikkede element
    //----------------------------------------------

    selected = obj.target;

    // b. find det klikkede elementets ID
    //---------------------------------------------

    selectedID = selected.getAttribute("id");

    // c. find  det klikkede elements fillfarve
    //---------------------------------------------

    color = selected.getAttribute("fill");
    console.log(color);

    // d. vis infobokse
    //--------------------------------------------

    if (selectedID == "punkt1") {
      info1.style.visibility = "visible";
      infoboks = info1;
    }

    if (selectedID == "punkt2") {
      info2.style.visibility = "visible";
      infoboks = info2;
    }

    if (selectedID == "punkt3") {
      info3.style.visibility = "visible";
      infoboks = info3;
    }

    if (selectedID == "punkt4") {
      info4.style.visibility = "visible";
      infoboks = info4;
    }
    if (selectedID == "punkt5") {
      info5.style.visibility = "visible";
      infoboks = info5;
    }

    // 4. hvis der tidligere har været klikket skal det forige element skifte farve til original
    //------------------------------------------------------------------------------------

    if (active) {
      active.setAttribute("fill", color);
    }

    //gør det klikkede til det aktive
    //-------------------------------------------------------------------------

    active = selected;

    //skift farve på det valgte
    //-------------------------------------------------------------------------

    if (color === "#b62300") {
      document.querySelector("#" + selectedID).setAttribute("fill", "#123456");
    }

    //reset farve og skjul tekst hvis valgt elementet allerede er aktivt
    //--------------------------------------------------------------------------
    else {
      document.querySelector("#" + selectedID).setAttribute("fill", "#b62300");
      infoboks.style.visibility = "hidden";
    }
  }
}
