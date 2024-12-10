// https://www.mathjax.org/

let calcDivs = document.querySelectorAll(".calculations div");
let selector = document.querySelector("select");
let unitDescr = document.querySelectorAll(".unitDescriptions h2");

document.querySelector("#home").addEventListener("click", function() {
    // clears calculations divs
    for (i = 0; i < calcDivs.length; i++) {
        calcDivs[i].style.display = "none";
    }
    // sets home calculations divs placeholders
    calcDivs[9].style.display = "inline-block";
    calcDivs[10].style.display = "inline-block";
    calcDivs[11].style.display = "inline-block";
    // sets selector value to default 0
    selector.value = 0;
    for (j = 0; j < unitDescr.length; j++) {
        unitDescr[j].style.display = "none";
    }
    unitDescr[0].style.display = "block"
});

document.querySelector("#clear").addEventListener("click", function() {
    // clears calculator inputs
    let clearInputs = document.querySelectorAll("input");
    clearInputs.forEach(function(el) {
        el.value = " ";
    });
    // let clearSpans = document.querySelectorAll("span");
    // clearSpans.forEach(function (el) {
        // el.innerHTML = "____";
    // });
    // document.getElementById("graph_draw").innerHTML = "&#9711;&#9711;&#9711;&#9711;&#9711;--&#9711;&#9711;&#9711;&#9711;&#9711;";
});

function unitSelection(value) {
    if (value === "flowCorrections") {
        // clears calculations divs
        for (i = 0; i < calcDivs.length; i++) {
            calcDivs[i].style.display = "none";
        }
        // sets calculations divs for 31073
        calcDivs[0].style.display = "inline-block";
        calcDivs[1].style.display = "inline-block";
        calcDivs[3].style.display = "inline-block";
        // sets unit Description h2
        for (j = 0; j < unitDescr.length; j++) {
            unitDescr[j].style.display = "none";
        }
        unitDescr[1].style.display = "block"
    } else if (value === "ppm") {
        // clears calculations divs
        for (i = 0; i < calcDivs.length; i++) {
            calcDivs[i].style.display = "none";
        }
        // sets calculations divs for 31077
        calcDivs[0].style.display = "inline-block";
        calcDivs[1].style.display = "inline-block";
        calcDivs[2].style.display = "inline-block";
        // sets unit Description h2
        for (j = 0; j < unitDescr.length; j++) {
            unitDescr[j].style.display = "none";
        }
        unitDescr[2].style.display = "block"
    } else if (value === "scfm") {
        // clears calculations divs
        for (i = 0; i < calcDivs.length; i++) {
            calcDivs[i].style.display = "none";
        }
        // sets calculations divs for 282700
        calcDivs[4].style.display = "inline-block";
        calcDivs[8].style.display = "inline-block";
        // sets unit Description h2
        for (j = 0; j < unitDescr.length; j++) {
            unitDescr[j].style.display = "none";
        }
        unitDescr[3].style.display = "block"
    } else if (value === "conversionClassic") {
        // clears calculations divs
        for (i = 0; i < calcDivs.length; i++) {
            calcDivs[i].style.display = "none";
        }
        // sets calculations divs for 282800
        calcDivs[5].style.display = "inline-block";
        // calcDivs[8].style.display = "inline-block";
        // sets unit Description h2
        for (j = 0; j < unitDescr.length; j++) {
            unitDescr[j].style.display = "none";
        }
        unitDescr[4].style.display = "block"
    } else if (value === "282900") {
        // clears calculations divs
        for (i = 0; i < calcDivs.length; i++) {
            calcDivs[i].style.display = "none";
        }
        // sets calculations divs for 282900
        calcDivs[6].style.display = "inline-block";
        calcDivs[8].style.display = "inline-block";
        // sets unit Description h2
        for (j = 0; j < unitDescr.length; j++) {
            unitDescr[j].style.display = "none";
        }
        unitDescr[5].style.display = "block"
    } else if (value === "283200") {
        // clears calculations divs
        for (i = 0; i < calcDivs.length; i++) {
            calcDivs[i].style.display = "none";
        }
        // sets calculations divs for 283200
        calcDivs[7].style.display = "inline-block";
        calcDivs[8].style.display = "inline-block";
        // sets unit Description h2
        for (j = 0; j < unitDescr.length; j++) {
            unitDescr[j].style.display = "none";
        }
        unitDescr[6].style.display = "block"
    } 
}

function flowCorrection() {
    let psi = Number(document.getElementById('psi').value),
        flow = Number(document.getElementById('flow').value),
        // NOTE: ambient air = 14.7psi
        ambient_air = 14.7;
        corr_factor = Math.sqrt((psi + ambient_air) / ambient_air),
        corr_flow = flow * corr_factor;

    if (psi === 0 || flow === 0) {
        document.getElementById('displayCorrFactor').innerText = "____";
        document.getElementById('displayCorrFlow').innerText = "____";
    } else {
        // display corr_factor
        document.getElementById('displayCorrFactor').innerText = corr_factor;
        // display corr_flow
        document.getElementById('displayCorrFlow').innerText = corr_flow;
    }
}
flowCorrection();




function inHg_calc() {
    let inHg = Number(document.getElementById('inHg_input').value),
        psi = inHg*0.4911541,
        inAq = inHg*13.59509;

    if (inHg === 0) {
        document.getElementById('inHg_to_psi').innerText = '--';
        document.getElementById('inHg_to_inAq').innerText = '--';
    } else {
        document.getElementById('inHg_to_psi').innerText = psi.toFixed(4);
        document.getElementById('inHg_to_inAq').innerText = inAq.toFixed(4);
    }
}
inHg_calc();

function psi_calc() {
    let psi = Number(document.getElementById('psi_input').value),
        inHg = psi*2.036021,
        inAq = psi*27.67989;

    if (psi === 0) {
        document.getElementById('psi_to_inHg').innerText = '--';
        document.getElementById('psi_to_inAq').innerText = '--';
    } else {
        document.getElementById('psi_to_inHg').innerText = inHg.toFixed(4);
        document.getElementById('psi_to_inAq').innerText = inAq.toFixed(4);
    }
}
psi_calc();

function inAq_calc() {
    let inAq = Number(document.getElementById('inAq_input').value),
        psi = inAq*0.0361273,
        inHg = inAq*0.0735559;

    if (inAq === 0) {
        document.getElementById('inAq_to_psi').innerText = '--';
        document.getElementById('inAq_to_inHg').innerText = '--';
    } else {
        document.getElementById('inAq_to_psi').innerText = psi.toFixed(4);
        document.getElementById('inAq_to_inHg').innerText = inHg.toFixed(4);
    }
}
inAq_calc();

function ppm_calc() {
    let ppm = Number(document.getElementById('ppm_input').value),
        scfm = ppm*13.14;

    if (ppm === 0) {
        document.getElementById('ppm_to_scfm').innerText = '--';
    } else {
        document.getElementById('ppm_to_scfm').innerText = scfm.toFixed(4);
    }
}
ppm_calc();

function scfm_calc() {
    let scfm = Number(document.getElementById('scfm_input').value),
        psi = scfm*0.0761;

    if (scfm === 0) {
        document.getElementById('scfm_to_ppm').innerText = '--';
    } else {
        document.getElementById('scfm_to_ppm').innerText = psi.toFixed(4);
    }
}
scfm_calc();

function GrPerMin_calc() {
    let GrPerMin = Number(document.getElementById('GrPerMin_input').value),
        // ppm = GrPerMin*0.0022,
        ppm = GrPerMin*0.0022046278573573,
        scfm = ppm*13.14;

    if (GrPerMin === 0) {
        document.getElementById('GrPerMin_to_ppm').innerText = '--';
        document.getElementById('GrPerMin_to_scfm').innerText = '--';
    } else {
        document.getElementById('GrPerMin_to_ppm').innerText = ppm.toFixed(4);
        document.getElementById('GrPerMin_to_scfm').innerText = scfm.toFixed(4);
    }
}
GrPerMin_calc();

function GrPerSec_calc() {
    // == NOTE: confusing conversions DOUBLE CHECK EVERYTHING!!!! ==
    // NOTE: everthing thing checked out :-D all is correct
    // https://www.unitconverters.net/flow-mass/pound-hour-to-gram-second.htm (NOTE: test for safety valve must be in grams/second (g/s))
    // - **Result:** 20 gram/second = 158.73282877 pound/hour
    // 
    // https://xchanger.com/calculators/gas-flow-calculator/
    // - **Result:** 159 pound/hour = 35 SCFM
    let GrPerSec = Number(document.getElementById('GrPerSec_input').value),
        ppm = GrPerSec*0.13227,
        scfm = ppm*13.14;

    if (GrPerSec === 0) {
        document.getElementById('GrPerSec_to_ppm').innerText = '--';
        document.getElementById('GrPerSec_to_scfm').innerText = '--';
    } else {
        document.getElementById('GrPerSec_to_ppm').innerText = ppm.toFixed(4);
        document.getElementById('GrPerSec_to_scfm').innerText = scfm.toFixed(4);
    }
}
GrPerSec_calc();

function GallonPerSec_calc() {
    let GallonPerSec = Number(document.getElementById('GallonPerSec_input').value),
        scfm = GallonPerSec*1.73545,
        ppm = scfm*0.0761;

    if (GallonPerSec === 0) {
        document.getElementById('GallonPerSec_to_ppm').innerText = '--';
        document.getElementById('GallonPerSec_to_scfm').innerText = '--';
    } else {
        document.getElementById('GallonPerSec_to_ppm').innerText = ppm.toFixed(4);
        document.getElementById('GallonPerSec_to_scfm').innerText = scfm.toFixed(4);
    }
}
GallonPerSec_calc();

function flowCorrFactor_calc() {
    let psi = Number(document.getElementById('flowCorr_psi_input').value),
        flow = Number(document.getElementById('flowCorr_flow_input').value),
        ambient_psi = 14.7,
        corrFactor = Math.sqrt((psi + ambient_psi)/ambient_psi),
        corrFlow = corrFactor*flow;
    // console.log(flow)

    document.getElementById('corrFactor').innerText = corrFactor.toFixed(4);
    document.getElementById('corrFlow').innerText = corrFlow.toFixed(8);
}
flowCorrFactor_calc();




// prevents user from entering anything into input that isn't either a digit or qty:1 decimal
// NOTE: this way it's possible to use type="text" for input (I don't want to have possibility of user scrolling or using arrows to increment number value of input by +1 or -1) WHY? because this form is dealing with a lot of decimals. If user accidentally scrolls or hits arrow key, they will loose their place (number will be overwritten by an integer instead of a decimal)
const digitPeriodRegExp = /([\d]+[\.]?[\d]*)/,
    inputs = document.querySelectorAll('input');
// NOTE: works perfectly :-D
for (let input of inputs) {
    input.addEventListener('input', function() {
        let num = Number(input.value),
            regGroup = digitPeriodRegExp.exec(input.value);

        if (typeof input.value === "string" && regGroup !== null) {
            input.value = '';
            if (regGroup[1]) {
                input.value = regGroup[1];
            }
            input.oninput();
            return;
        } else {
            input.value = '';
            input.oninput();
            return;
        }
    })
}

// add gesture for user to select all text in field using doubleclick
for (let input of inputs) {
    input.addEventListener('dblclick', function() {
        input.select();
    })
}

// Code by ethanny2
// https://gist.github.com/ethanny2/44d5ad69970596e96e0b48139b89154b
// Based on this http://jsfiddle.net/brettwp/J4djY/
function detectDoubleTapClosure() {
  let lastTap = 0;
  let timeout;
  return function detectDoubleTap(event) {
    const curTime = new Date().getTime();
    const tapLen = curTime - lastTap;
    if (tapLen < 500 && tapLen > 0) {
      // console.log('Double tapped!');
        if (event.target.type === "text") {
            event.target.select();
        }
      event.preventDefault();
    } else {
      timeout = setTimeout(() => {
        clearTimeout(timeout);
      }, 500);
    }
    lastTap = curTime;
  };
}

/* Regex test to determine if user is on mobile */
if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
  document.body.addEventListener('touchend', detectDoubleTapClosure());
}


