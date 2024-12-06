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

function ppm_calc() {
    let ppm = Number(document.getElementById('ppm_input').value),
        scfm = ppm*13.14;

    if (ppm === 0) {
        document.getElementById('ppm_to_scfm').innerText = '--';
    } else {
        document.getElementById('ppm_to_scfm').innerText = scfm.toFixed(4);
    }
}

function scfm_calc() {
    let scfm = Number(document.getElementById('scfm_input').value),
        psi = scfm*0.0761;

    if (scfm === 0) {
        document.getElementById('scfm_to_ppm').innerText = '--';
    } else {
        document.getElementById('scfm_to_ppm').innerText = psi.toFixed(4);
    }
}

function GrPerMin_calc() {
    let GrPerMin = Number(document.getElementById('GrPerMin_input').value),
        // ppm = GrPerMin*0.0022,
        ppm = GrPerMin*0.0022046278573573,
        scfm = GrPerMin*13.14;

    if (GrPerMin === 0) {
        document.getElementById('GrPerMin_to_ppm').innerText = '--';
        document.getElementById('GrPerMin_to_scfm').innerText = '--';
    } else {
        document.getElementById('GrPerMin_to_ppm').innerText = ppm.toFixed(4);
        document.getElementById('GrPerMin_to_scfm').innerText = scfm.toFixed(4);
    }
}

function GrPerSec_calc() {
    // == left off here == confusing unit conversions
    // == NOTE: DOUBLE CHECK EVERYTHING!!!! ==
    let GrPerSec = Number(document.getElementById('GrPerSec_input').value),
        ppm = GrPerSec*0.0085714304611058,
        scfm = GrPerSec*0.112623;

    if (GrPerSec === 0) {
        document.getElementById('GrPerSec_to_ppm').innerText = '--';
        document.getElementById('GrPerSec_to_scfm').innerText = '--';
    } else {
        document.getElementById('GrPerSec_to_ppm').innerText = ppm.toFixed(4);
        document.getElementById('GrPerSec_to_scfm').innerText = scfm.toFixed(4);
    }
}
