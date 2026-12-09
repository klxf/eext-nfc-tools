/* Making sure the JavaScript file is being loaded correctly - check the message in the console (FF & Chrome - Hit F12 in your browser) */

/*******************************************************************************
 ************************     Persistent data check   ***************************
 ******************************************************************************/

/*******************************************************************************
 * Value to get the persistent data if it exists and set the selection
 * if needed , as this will onwly be usable from the tags pages
 ******************************************************************************/
let persitent = false;
let mainPageRestored = 0;
const loadSelection = () => {
	console.log('Index.js file Loaded Correctly');

	// Get the value as persistent in case of page changing
	materialLastPage = localStorage.getItem('persistentMaterial');
	let readerTagLastpage = localStorage.getItem('persistentReaderTag');
	let icLastPage = localStorage.getItem('persistentIC');
	mainPageRestored = localStorage.getItem('persistentMain');
	// console.log("material: " + materialLastPage);
	// console.log("Type: " + readerTagLastpage);
	// console.log("IC: " + icLastPage);

	// In case there is a persistent data
	if (materialLastPage != null && readerTagLastpage != null && icLastPage != null) {
		setInput(document.getElementById('dielectricTypeID'), materialLastPage);
		setInput(document.getElementById('icTypeID'), readerTagLastpage);

		if (readerTagLastpage == 'readerTOpt') {
			document.getElementById('readerTypeID').disabled = false;
			document.getElementById('tagTypeID').disabled = true;
			setInput(document.getElementById('readerTypeID'), icLastPage);
			document.getElementById('selectionButton').disabled = false;
		} else if (readerTagLastpage == 'tagTOpt') {
			document.getElementById('readerTypeID').disabled = true;
			document.getElementById('tagTypeID').disabled = false;
			setInput(document.getElementById('tagTypeID'), icLastPage);
			document.getElementById('selectionButton').disabled = false;
		}
		persitent = true;
	} else {
		persitent = false;
	}
	// Clean the values
	sessionStorage.clear();
};

/*******************************************************************************
 * Run Selection and update if needed
 ******************************************************************************/

loadSelection();

/*******************************************************************************
 ******************************     Variables    *******************************
 ******************************************************************************/

/*******************************************************************************
 * General Values/Constants
 ******************************************************************************/

/* Constant Variables  */
const NFCFreq = 13.56;
const omega = parseFloat(2 * Math.PI * NFCFreq * 1000000);

const minLantVal = 1.6;
const maxLantVal = 1.85;

let material;
let mainPage = 0;

/* Material Defaults  */
let defaultLenght = 0;
let defaultWidth = 0;
let defaultTrackWidth = 0;
let defaultgapTracks = 0;
let defaultAdditionalOverlap = 0;
let defaultTrackThickness = 0;
let defaultNumberOfTurns = 0;
let defaultTurnExponent = 0;
let defaultPCBThickness = 0;
let defaultEpsilonR = 0;

// FR4
const defaultLenghtFR4 = 53;
const defaultWidthFR4 = 26;
const defaultTrackWidthFR4 = 250;
const defaultgapTracksFR4 = 300;
const defaultAdditionalOverlapFR4 = 0;
const defaultTrackThicknessFR4 = 35;
const defaultNumberOfTurnsFR4 = 3;
const defaultTurnExponentFR4 = 1.66;
const defaultPCBThicknessFR4 = 1.59;
const defaultEpsilonRFR4 = 4.3;
// FLEX
const defaultLenghtFlex = 24;
const defaultWidthFlex = 18;
const defaultTrackWidthFlex = 150;
const defaultgapTracksFlex = 500;
const defaultAdditionalOverlapFlex = 0;
const defaultTrackThicknessFlex = 35;
const defaultNumberOfTurnsFlex = 6;
const defaultTurnExponentFlex = 1.6;
const defaultPCBThicknessFlex = 0.125;
const defaultEpsilonRFlex = 3.5;
// AIR CORE
const defaultLenghtAirCore = 13.5;
const defaultWidthAirCore = 13.5;
const defaultTrackWidthAirCore = 138;
const defaultgapTracksAirCore = 18;
const defaultAdditionalOverlapAirCore = 0;
const defaultTrackThicknessAirCore = 138;
const defaultNumberOfTurnsAirCore = 10;
const defaultTurnExponentAirCore = 1.9;
const defaultPCBThicknessAirCore = 0.001;
const defaultEpsilonRAirCore = 1;

/*******************************************************************************
 * Readers Values/Constants
 ******************************************************************************/

/* Reader Matching Defaults  */
let defaultQ = 0;
let defaultTI = 0;
let defaultFEMC = 0;
let defaultL0 = 0;

// PN7462
const defaultQPN7x6x = 25;
const defaultTIPN7x6x = 20;
const defaultFEMCPN7x6x = 14.6;
const defaultL0PN7x6x = 470;
// PN5180
const defaultQPN5180 = 25;
const defaultTIPN5180 = 20;
const defaultFEMCPN5180 = 14.6;
const defaultL0PN5180 = 470;

// PN5190
const defaultQPN5190 = 25;
const defaultTIPN5190 = 16;
const defaultFEMCPN5190 = 14.6;
const defaultL0PN5190 = 160;

// CLRC6636/MFRC663/SLRC630
const defaultQCLRC663 = 20;
const defaultTICLRC663 = 20;
const defaultFEMCCLRC663 = 21.0;
const defaultL0CLRC663 = 470;
// CLRC663 PLUS
const defaultQCLRC663Plus = 35;
const defaultTICLRC663Plus = 20;
const defaultFEMCCLRC663Plus = 21.0;
const defaultL0CLRC663Plus = 470;
// PN7120
const defaultQPN7120 = 20;
const defaultTIPN7120 = 70;
const defaultFEMCPN7120 = 15.8;
const defaultL0PN7120 = 560;
// PN7150
const defaultQPN7150 = 20;
const defaultTIPN7150 = 30;
const defaultFEMCPN7150 = 14.6;
const defaultL0PN7150 = 470;

// PN7160
const defaultQPN7160 = 20;
const defaultTIPN7160 = 20;
const defaultFEMCPN7160 = 22.0;
const defaultL0PN7160 = 160;

// PN7642
const defaultQPN7642 = 25;
const defaultTIPN7642 = 17;
const defaultFEMCPN7642 = 14.6;
const defaultL0PN7642 = 160;

// PN7220
const defaultQPN7220 = 25;
const defaultTIPN7220 = 16;
const defaultFEMCPN7220 = 14.6;
const defaultL0PN7220 = 160;

/*******************************************************************************
 * Antenna Values/Constants
 ******************************************************************************/

/*  Helpers  */
let equivalentDiameter = 0;
let avrgLenghtA = 0;
let avrgLenghtB = 0;
let overlapAreaCrossing = 0;
let micro0 = 0;
let e0 = 0;
let LNAValue = 0;
let LNBValue = 0;
let M1 = 0;
let M2 = 0;
let L1 = 0;
let L2 = 0;
let RDC = 0;
let RAC = 0;
let CBridge = 0;
let interTurnCapCTurn = 0;
let electricalLenghtCel = 0;
let inductanceLant = 0;
let inductanceLantMin = 0;
let inductanceLantMax = 0;
let inductanceLantRound = 0;
let inductanceLantMinRound = 0;
let inductanceLantMaxRound = 0;
let inductanceLantScaled = 0;
let inductanceLantMinScaled = 0;
let inductanceLantMaxScaled = 0;

let lant = 0;
let cant0 = 0;
let cant = 0;
let rant0 = 0;
let rant = 0;
let fres0 = 0;
let fres = 0;

/* Tuning Values  */

let Qa = 0;
let Rs = 0;
let Rpa = 0;
let C0 = 0;
let Rtr = 0;
let Xtr = 0;
let C1 = 0;
let C2 = 0;

let prov1 = 0;
let prov2 = 0;
let prov3 = 0;
let prov4 = 0;

/* Values from Fields  */

let lengthFieldValue = 0;
let widthFieldValue = 0;
let trackWidthFieldValue = 0;
let gapTracksFieldValue = 0;
let additionalOverlapFieldValue = 0;
let trackThicknessFieldValue = 0;
let numberOfTurnsFieldValue = 0;
let turnExponentFieldValue = 0;
let pcbThicknessFieldValue = 0;
let epsilonRFieldValue = 0;

let QfactorFieldValue = 0;
let targetImpedanceFieldValue = 0;
let L0FieldValue = 0;
let fEMCFieldValue = 0;

let checkboxStatus = false;

let errorStr = '\n';

/*******************************************************************************
 * Tag Values/Constants
 ******************************************************************************/

/* Aux variables */
var needCTag = 0;
var CantTag = 0;
var auxCapTag = 0;

/* TAG IC Defaults */

const freqTag = 13.7;
const ntagI2cCap = 50;
const ntag213FCap = 50;
const ntag223FCap = 50;
const ntag424F = 50;
const slix2Cap = 23.5;
const icode_3_23 = 23.5;
const icode_3_97 = 97;
const ntag_x_17 = 17;
const ntag_x_50 = 50;
const ntag5linkCap = 15;
const ntagI2cCappF = ntagI2cCap * 0.000000000001;
const ntag213FCappF = ntag213FCap * 0.000000000001;
const ntag223pFCap = ntag223FCap * 0.000000000001;
const ntag424pFCap = ntag424F * 0.000000000001;
const ntag_x_17CappF = ntag_x_17 * 0.000000000001;
const ntag_x_50CappF = ntag_x_50 * 0.000000000001;
const slix2CappF = slix2Cap * 0.000000000001;
const icode_3_23_CappF = icode_3_23 * 0.000000000001;
const icode_3_97_CappF = icode_3_97 * 0.000000000001;
const ntag5linkCappF = ntag5linkCap * 0.000000000001;
const extrapFCant = 5;
const extrapFCantpF = extrapFCant * 0.000000000001;

let icCapacitancetag = 0;
let LTag = 0;
let InductanceNeededNoMatchCap = 0;

const omegaTag = parseFloat(2 * Math.PI * freqTag * 1000000);

var needCTag = 0;
var CantTag = 0;
var auxCapTag = 0;

let capTag = 0;

/*******************************************************************************
 * NTAG Boost Values/Constants
 ******************************************************************************/

// Default variables
const deftargetQFactorBoost = 12.3;
const detargetImpedanceBoost = 40;
const defreceivResonanceFreq = 14.84;
const defminHSupport = 0.22;
const defmaxHSupport = 6;
const defrxDivRadio = 0.58;

// Calculation variables
let inductanceBoost = 0;
let resistanceBoost = 0;
let capatitanceBoost = 0;

let antennaWidthBoost = 0;
let antennaLenghtBoost = 0;
let noturnsBoost = 0;

let targetQFactorBoost = 0;
let targetImpedanceBoost = 0;
let receivResonanceFreq = 0;
let minHSupport = 0;
let maxHSupport = 0;
let rxDivRadio = 0;

const dischargeResTx = 300;
const dischargeResRx = 1100;

let omegaBoost = omega;

let antennaQFactorBoost = 0;
let achivImpedanceBoost = 0;

const hminTargetBoost = 40;
let peakIndAntennaVminBoost = 0;
let laLbRxVolminBoost = 0;
const hmaxTargetBoost = 1.4;
let peakIndAntennaVmaxBoost = 0;
let laLbRxVolmaxBoost = 0;
let totalParallelcapBoost = 0;

const parasiticCapBoost = 12;
const parasiticResTxBoost = 47;
const parasiticResBoost = 300;

let dampResRqBoost = 0;
let RqBoost = 0;
let Cp1Boost = 0;
let Cp2Boost = 0;
let CsBoost = 0;

let zaiBoost = 0;
let zarBoost = 0;
let zcaBoost = 0;

let r1Boost = 0;

let volRealBoost = 0;

let raBoost = 0;
let xaBoost = 0;
let x1Boost = 0;
let volImgBoost = 0;
let r2Boost = 0;
let rprBoost = 0;
let x2Boost = 0;
let x2helperVal = 0;
let xprBoost = 0;
let rprBoostTX = 0;

let cptot = 0;
let rpaBoost = 0;

let xp1Boost = 0;
let xp2Boost = 0;
let zrsBoost = 0;
let zisBoost = 0;
let zarBoost2 = 0;
let zaiBoost2 = 0;
let zprBoost = 0;
let zpiBoost = 0;

const bcnom38 = 0.102;
const bcnom37_5 = 0.107;
const bcnom37 = 0.114;
const bcnom36_5 = 0.119;
const bcnom36 = 0.127;
const bcnom35_5 = 0.135;
const bcnom35 = 0.142;
const bcnom34_5 = 0.15;
const bcnom34 = 0.16;
const bcnom33_5 = 0.17;
const bcnom33 = 0.18;
const bcnom32_5 = 0.191;
const bcnom32 = 0.203;
const bcnom31_5 = 0.213;
const bcnom31 = 0.226;
const bcnom30_5 = 0.241;
const bcnom30 = 0.254;
const bcnom29_5 = 0.269;
const bcnom29 = 0.287;
const bcnom28_5 = 0.302;
const bcnom28 = 0.32;

const bcsb38 = 0.113;
const bcsb37_5 = 0.119;
const bcsb37 = 0.126;
const bcsb36_5 = 0.133;
const bcsb36 = 0.141;
const bcsb35_5 = 0.149;
const bcsb35 = 0.156;
const bcsb34_5 = 0.166;
const bcsb34 = 0.177;
const bcsb33_5 = 0.187;
const bcsb33 = 0.198;
const bcsb32_5 = 0.211;
const bcsb32 = 0.224;
const bcsb31_5 = 0.234;
const bcsb31 = 0.246;
const bcsb30_5 = 0.263;
const bcsb30 = 0.277;
const bcsb29_5 = 0.293;
const bcsb29 = 0.311;
const bcsb28_5 = 0.329;
const bcsb28 = 0.347;

const airCoil38 = (bcsb38 - bcnom38).toFixed(3);
const airCoil37_5 = (bcsb37_5 - bcnom37_5).toFixed(3);
const airCoil37 = (bcsb37 - bcnom37).toFixed(3);
const airCoil36_5 = (bcsb36_5 - bcnom36_5).toFixed(3);
const airCoil36 = (bcsb36 - bcnom36).toFixed(3);
const airCoil35_5 = (bcsb35_5 - bcnom35_5).toFixed(3);
const airCoil35 = (bcsb35 - bcnom35).toFixed(3);
const airCoil34_5 = (bcsb34_5 - bcnom34_5).toFixed(3);
const airCoil34 = (bcsb34 - bcnom34).toFixed(3);
const airCoil33_5 = (bcsb33_5 - bcnom33_5).toFixed(3);
const airCoil33 = (bcsb33 - bcnom33).toFixed(3);
const airCoil32_5 = (bcsb32_5 - bcnom32_5).toFixed(3);
const airCoil32 = (bcsb32 - bcnom32).toFixed(3);
const airCoil31_5 = (bcsb31_5 - bcnom31_5).toFixed(3);
const airCoil31 = (bcsb31 - bcnom31).toFixed(3);
const airCoil30_5 = (bcsb30_5 - bcnom30_5).toFixed(3);
const airCoil30 = (bcsb30 - bcnom30).toFixed(3);
const airCoil29_5 = (bcsb29_5 - bcnom29_5).toFixed(3);
const airCoil29 = (bcsb29 - bcnom29).toFixed(3);
const airCoil28_5 = (bcsb28_5 - bcnom28_5).toFixed(3);
const airCoil28 = (bcsb28 - bcnom28).toFixed(3);

let defaultTrackThicknessAirCoil = bcsb38;

/*******************************************************************************
 *****************************  Generic functions ******************************
 ******************************************************************************/

/*******************************************************************************
 * Function to reset the value of the element
 ******************************************************************************/

function resetInput(element) {
	element.value = '';
}

/*******************************************************************************
 * Function to set the value of the element
 ******************************************************************************/

function setInput(element, val) {
	element.value = val;
}

/*******************************************************************************
 * Function to get the value of the element
 ******************************************************************************/

function getInputValue(element) {
	return element.value;
}

/*******************************************************************************
 *****************************  Validation functions ***************************
 ******************************************************************************/

/*******************************************************************************
 * Function to validate that the key pressed was either a number or a "."
 ******************************************************************************/

function validateInput(event) {
	let charCode = event.keyCode;
	// 46 = ". "  leess than 31 ares special  48 = 0 57 = 9
	if (charCode != 46 && charCode > 31 && (charCode < 48 || charCode > 57)) {
		return false;
	} else {
		return true;
	}
}

/*******************************************************************************
 * Function to check teh AWG in the selection
 ******************************************************************************/
function checkAirCoil() {
	let AGW = document.getElementById('AWGID').value;
	// console.log("AGW:  " + AGW);
	// console.log("debug3 :  ");
	if (AGW == 'SelectOpt') {
		alert('Please select one option');
		gapTracksFieldValue = '';
		trackThicknessFieldValue = '';
		trackWidthFieldValue = '';
	}
	if (AGW == '28Opt') {
		gapTracksFieldValue = airCoil28 * 1000;
		trackThicknessFieldValue = bcnom28 * 1000;
		trackWidthFieldValue = bcnom28 * 1000;
	}
	if (AGW == '28_5Opt') {
		gapTracksFieldValue = airCoil28_5 * 1000;
		trackThicknessFieldValue = bcnom28_5 * 1000;
		trackWidthFieldValue = bcnom28_5 * 1000;
	}
	if (AGW == '29Opt') {
		gapTracksFieldValue = airCoil29 * 1000;
		trackThicknessFieldValue = bcnom29 * 1000;
		trackWidthFieldValue = bcnom29 * 1000;
	}
	if (AGW == '29_5Opt') {
		gapTracksFieldValue = airCoil29_5 * 1000;
		trackThicknessFieldValue = bcnom29_5 * 1000;
		trackWidthFieldValue = bcnom29_5 * 1000;
	}
	if (AGW == '30Opt') {
		gapTracksFieldValue = airCoil30 * 1000;
		trackThicknessFieldValue = bcnom30 * 1000;
		trackWidthFieldValue = bcnom30 * 1000;
	}
	if (AGW == '30_5Opt') {
		gapTracksFieldValue = airCoil30_5 * 1000;
		trackThicknessFieldValue = bcnom30_5 * 1000;
		trackWidthFieldValue = bcnom30_5 * 1000;
	}
	if (AGW == '31Opt') {
		gapTracksFieldValue = airCoil31 * 1000;
		trackThicknessFieldValue = bcnom31 * 1000;
		trackWidthFieldValue = bcnom31 * 1000;
	}
	if (AGW == '31_5Opt') {
		gapTracksFieldValue = airCoil31_5 * 1000;
		trackThicknessFieldValue = bcnom31_5 * 1000;
		trackWidthFieldValue = bcnom31_5 * 1000;
	}
	if (AGW == '32Opt') {
		gapTracksFieldValue = airCoil32 * 1000;
		trackThicknessFieldValue = bcnom32 * 1000;
		trackWidthFieldValue = bcnom32 * 1000;
	}
	if (AGW == '32_5Opt') {
		gapTracksFieldValue = airCoil32_5 * 1000;
		trackThicknessFieldValue = bcnom32_5 * 1000;
		trackWidthFieldValue = bcnom32_5 * 1000;
	}
	if (AGW == '33Opt') {
		gapTracksFieldValue = airCoil33 * 1000;
		trackThicknessFieldValue = bcnom33 * 1000;
		trackWidthFieldValue = bcnom33 * 1000;
	}
	if (AGW == '33_5Opt') {
		gapTracksFieldValue = airCoil33_5 * 1000;
		trackThicknessFieldValue = bcnom33_5 * 1000;
		trackWidthFieldValue = bcnom33_5 * 1000;
	}
	if (AGW == '34Opt') {
		gapTracksFieldValue = airCoil34 * 1000;
		trackThicknessFieldValue = bcnom34 * 1000;
		trackWidthFieldValue = bcnom34 * 1000;
	}
	if (AGW == '34_5Opt') {
		gapTracksFieldValue = airCoil34_5 * 1000;
		trackThicknessFieldValue = bcnom34_5 * 1000;
		trackWidthFieldValue = bcnom34_5 * 1000;
	}
	if (AGW == '35Opt') {
		gapTracksFieldValue = airCoil35 * 1000;
		trackThicknessFieldValue = bcnom35 * 1000;
		trackWidthFieldValue = bcnom35 * 1000;
	}
	if (AGW == '35_5Opt') {
		gapTracksFieldValue = airCoil35_5 * 1000;
		trackThicknessFieldValue = bcnom35_5 * 1000;
		trackWidthFieldValue = bcnom35_5 * 1000;
	}
	if (AGW == '36Opt') {
		gapTracksFieldValue = airCoil36 * 1000;
		trackThicknessFieldValue = bcnom36 * 1000;
		trackWidthFieldValue = bcnom36 * 1000;
	}
	if (AGW == '36_5Opt') {
		gapTracksFieldValue = airCoil36_5 * 1000;
		trackThicknessFieldValue = bcnom36_5 * 1000;
		trackWidthFieldValue = bcnom36_5 * 1000;
	}
	if (AGW == '37Opt') {
		gapTracksFieldValue = airCoil37 * 1000;
		trackThicknessFieldValue = bcnom37 * 1000;
		trackWidthFieldValue = bcnom37 * 1000;
	}
	if (AGW == '37_5Opt') {
		gapTracksFieldValue = airCoil37_5 * 1000;
		trackThicknessFieldValue = bcnom37_5 * 1000;
		trackWidthFieldValue = bcnom37_5 * 1000;
	}
	if (AGW == '38Opt') {
		gapTracksFieldValue = airCoil38 * 1000;
		trackThicknessFieldValue = bcnom38 * 1000;
		trackWidthFieldValue = bcnom38 * 1000;
	}

	pcbThicknessFieldValue = 0.001;
	epsilonRFieldValue = 1;
	// console.log("debug4 :  ");
	setInput(document.getElementById('gapTracksField'), gapTracksFieldValue);
	setInput(document.getElementById('trackThicknessField'), trackThicknessFieldValue);
	// console.log("debug5 :  ");
}

/*******************************************************************************
 * Function to validate that the value is not 0
 ******************************************************************************/

function validation0(element) {
	numberValid = parseFloat(element.value);

	if (numberValid <= 0) {
		alert('The input should be greater than 0');
		setInput(element, '');
	}
}

/*******************************************************************************
 *****************************  Selection functions ***************************
 ******************************************************************************/

/*******************************************************************************
 * Material selection function for the dropdown to set the values for the
 * calculation that are affected by the material chosen.
 ******************************************************************************/

function materialSelection() {
	// Get the value of the dielectric dropdown
	material = document.getElementById('dielectricTypeID').value;

	// Keep the value as persistent in case of page changing
	localStorage.setItem('persistentMaterial', material);

	// No selection made
	if (material == 'SelectOpt') {
		alert('Please select one valid option');
	}

	if (material == 'FR4Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultLenght = defaultLenghtFR4;
		defaultWidth = defaultWidthFR4;
		defaultTrackWidth = defaultTrackWidthFR4;
		defaultgapTracks = defaultgapTracksFR4;
		defaultAdditionalOverlap = defaultAdditionalOverlapFR4;
		defaultTrackThickness = defaultTrackThicknessFR4;
		defaultNumberOfTurns = defaultNumberOfTurnsFR4;
		defaultTurnExponent = defaultTurnExponentFR4;
		defaultPCBThickness = defaultPCBThicknessFR4;
		defaultEpsilonR = defaultEpsilonRFR4;
	}
	if (material == 'FlexOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultLenght = defaultLenghtFlex;
		defaultWidth = defaultWidthFlex;
		defaultTrackWidth = defaultTrackWidthFlex;
		defaultgapTracks = defaultgapTracksFlex;
		defaultAdditionalOverlap = defaultAdditionalOverlapFlex;
		defaultTrackThickness = defaultTrackThicknessFlex;
		defaultNumberOfTurns = defaultNumberOfTurnsFlex;
		defaultTurnExponent = defaultTurnExponentFlex;
		defaultPCBThickness = defaultPCBThicknessFlex;
		defaultEpsilonR = defaultEpsilonRFlex;
	}
	if (material == 'AirCoilOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultLenght = defaultLenghtAirCore;
		defaultWidth = defaultWidthAirCore;
		defaultTrackWidth = defaultTrackWidthAirCore;
		defaultgapTracks = defaultgapTracksAirCore;
		defaultAdditionalOverlap = defaultAdditionalOverlapAirCore;
		defaultTrackThickness = defaultTrackThicknessAirCore;
		defaultNumberOfTurns = defaultNumberOfTurnsAirCore;
		defaultTurnExponent = defaultTurnExponentAirCore;
		defaultPCBThickness = defaultPCBThicknessAirCore;
		defaultEpsilonR = defaultEpsilonRAirCore;
	}
}

/*******************************************************************************
 * Function for the dropdown to set if the calculation will be for a reader or
 * a tag.
 * The selection will enable/disable the other technology
 ******************************************************************************/

function ReaderTagSelection() {
	// Get the Value from the HTML dropdown
	let readerTagSelec = document.getElementById('icTypeID').value;

	// No selection made
	if (readerTagSelec == 'SelectOpt') {
		alert('Please select one option');
	}
	// Reader Selection
	if (readerTagSelec == 'readerTOpt') {
		// Keep the value as persistent in case of page changing
		localStorage.setItem('persistentReaderTag', readerTagSelec);
		// Disable options and set values
		document.getElementById('selectionButton').disabled = false;
		document.getElementById('readerTypeID').disabled = false;
		document.getElementById('tagTypeID').disabled = true;
		document.getElementById('tagTypeID').value = 'SelectOpt';
	}
	if (readerTagSelec == 'tagTOpt') {
		// Keep the value as persistent in case of page changing
		localStorage.setItem('persistentReaderTag', readerTagSelec);
		// Disable options and set values
		document.getElementById('selectionButton').disabled = false;
		document.getElementById('tagTypeID').disabled = false;
		document.getElementById('readerTypeID').disabled = true;
		document.getElementById('readerTypeID').value = 'SelectOpt';
	}
}

/*******************************************************************************
 * Function in case of a reader selection main
 ******************************************************************************/

function ReaderSelectionMain() {
	// Get the Value from the HTML dropdown
	let readerSelec = document.getElementById('readerTypeID').value;

	// No selection made
	if (readerSelec == 'SelectOpt') {
		alert('Please select one option');
	}

	// PN746X selection
	if (readerSelec == 'pn746xOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7x6x;
		defaultTI = defaultTIPN7x6x;
		defaultFEMC = defaultFEMCPN7x6x;
		defaultL0 = defaultL0PN7x6x;
	}

	// PN5180 selection
	if (readerSelec == 'pn5180Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN5180;
		defaultTI = defaultTIPN5180;
		defaultFEMC = defaultFEMCPN5180;
		defaultL0 = defaultL0PN5180;
	}

	// PN5190 selection
	if (readerSelec == 'pn5190Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN5190;
		defaultTI = defaultTIPN5190;
		defaultFEMC = defaultFEMCPN5190;
		defaultL0 = defaultL0PN5190;
		// alert(readerSelec);
	}

	// CLRC663/MFRC630/SLRC630 selection
	if (readerSelec == 'clrcFamOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQCLRC663;
		defaultTI = defaultTICLRC663;
		defaultFEMC = defaultFEMCCLRC663;
		defaultL0 = defaultL0CLRC663;
	}

	// CLRC663 PLUS selection
	if (readerSelec == 'clrcPlusOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQCLRC663Plus;
		defaultTI = defaultTICLRC663Plus;
		defaultFEMC = defaultFEMCCLRC663Plus;
		defaultL0 = defaultL0CLRC663Plus;
	}

	// PN7120 selection
	if (readerSelec == 'pn7120Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7120;
		defaultTI = defaultTIPN7120;
		defaultFEMC = defaultFEMCPN7120;
		defaultL0 = defaultL0PN7120;
	}

	// PN7150 selection
	if (readerSelec == 'pn7150Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7150;
		defaultTI = defaultTIPN7150;
		defaultFEMC = defaultFEMCPN7150;
		defaultL0 = defaultL0PN7150;
		// alert(readerSelec);
	}

	// PN7160 selection
	if (readerSelec == 'pn7160Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7160;
		defaultTI = defaultTIPN7160;
		defaultFEMC = defaultFEMCPN7160;
		defaultL0 = defaultL0PN7160;
		// alert(readerSelec);
	}

	// PN7642 selection
	if (readerSelec == 'pn7642Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7642;
		defaultTI = defaultTIPN7642;
		defaultFEMC = defaultFEMCPN7642;
		defaultL0 = defaultL0PN7642;
		// alert(readerSelec);
	}

	// PN7220 selection
	if (readerSelec == 'pn7220Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7220;
		defaultTI = defaultTIPN7220;
		defaultFEMC = defaultFEMCPN7220;
		defaultL0 = defaultL0PN7220;
		// alert(readerSelec);
	}
}

/*******************************************************************************
 * Function in case of a reader selection, this fucntion will set the default
 * tuning values for the calculations depending on the selected reader
 ******************************************************************************/

function ReaderSelection() {
	// Get the Value from the HTML dropdown
	let readerSelec = document.getElementById('readerTypeID').value;

	// No selection made
	if (readerSelec == 'SelectOpt') {
		alert('Please select one option');
	}

	// PN746X selection
	if (readerSelec == 'pn746xOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7x6x;
		defaultTI = defaultTIPN7x6x;
		defaultFEMC = defaultFEMCPN7x6x;
		defaultL0 = defaultL0PN7x6x;
	}

	// PN5180 selection
	if (readerSelec == 'pn5180Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN5180;
		defaultTI = defaultTIPN5180;
		defaultFEMC = defaultFEMCPN5180;
		defaultL0 = defaultL0PN5180;
	}

	// PN5190 selection
	if (readerSelec == 'pn5190Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN5190;
		defaultTI = defaultTIPN5190;
		defaultFEMC = defaultFEMCPN5190;
		defaultL0 = defaultL0PN5190;
		// alert(readerSelec);

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// CLRC663/MFRC630/SLRC630 selection
	if (readerSelec == 'clrcFamOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQCLRC663;
		defaultTI = defaultTICLRC663;
		defaultFEMC = defaultFEMCCLRC663;
		defaultL0 = defaultL0CLRC663;

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// CLRC663 PLUS selection
	if (readerSelec == 'clrcPlusOpt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQCLRC663Plus;
		defaultTI = defaultTICLRC663Plus;
		defaultFEMC = defaultFEMCCLRC663Plus;
		defaultL0 = defaultL0CLRC663Plus;

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// PN7120 selection
	if (readerSelec == 'pn7120Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7120;
		defaultTI = defaultTIPN7120;
		defaultFEMC = defaultFEMCPN7120;
		defaultL0 = defaultL0PN7120;

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// PN7150 selection
	if (readerSelec == 'pn7150Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7150;
		defaultTI = defaultTIPN7150;
		defaultFEMC = defaultFEMCPN7150;
		defaultL0 = defaultL0PN7150;
		// alert(readerSelec);

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// PN7160 selection
	if (readerSelec == 'pn7160Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7160;
		defaultTI = defaultTIPN7160;
		defaultFEMC = defaultFEMCPN7160;
		defaultL0 = defaultL0PN7160;
		// alert(readerSelec);

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// PN7642 selection
	if (readerSelec == 'pn7642Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7642;
		defaultTI = defaultTIPN7642;
		defaultFEMC = defaultFEMCPN7642;
		defaultL0 = defaultL0PN7642;
		// alert(readerSelec);

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// PN7220 selection
	if (readerSelec == 'pn7220Opt') {
		document.getElementById('selectionButton').disabled = false;
		defaultQ = defaultQPN7220;
		defaultTI = defaultTIPN7220;
		defaultFEMC = defaultFEMCPN7220;
		defaultL0 = defaultL0PN7220;
		// alert(readerSelec);

		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}
}

/*******************************************************************************
 * Function in case of a tag  selection, this fucntion will set the default
 * tuning values for the calculations depending on the selected tag
 ******************************************************************************/

function TagSelection() {
	// Get the Value from the HTML dropdown
	let tagSelec = document.getElementById('tagTypeID').value;

	// No selection made
	if (tagSelec == 'SelectOpt') {
		alert('Please select one option');
	}

	// NTAG I2C selection
	if (tagSelec == 'ntagI2COpt') {
		icCapacitancetag = ntagI2cCappF;
	}
	// NTAG 213 selection
	if (tagSelec == 'ntag213Opt') {
		icCapacitancetag = ntag213FCappF;
	}
	// NTAG 223 selection
	if (tagSelec == 'ntag223Opt') {
		icCapacitancetag = ntag223pFCap;
	}
	// NTAG 424 selection
	if (tagSelec == 'ntag424Opt') {
		icCapacitancetag = ntag424pFCap;
	}
	// NTAG X DNA 17pF selection
	if (tagSelec == 'ntagX_17') {
		icCapacitancetag = ntag_x_17CappF;
	}
	// NTAG X DNA 50pF selection
	if (tagSelec == 'ntagX_50') {
		icCapacitancetag = ntag_x_50CappF;
	}
	// Slix 2 Selection
	if (tagSelec == 'slixOpt') {
		icCapacitancetag = slix2CappF;
	}
	// ICODE 3 23.5pF Selection
	if (tagSelec == 'icode3_23') {
		icCapacitancetag = icode_3_23_CappF;
	}
	// ICODE 3 97pF Selection
	if (tagSelec == 'icode3_97') {
		icCapacitancetag = icode_3_97_CappF;
	}
	// NTAG 5 Link
	if (tagSelec == 'ntag5LinkOpt') {
		icCapacitancetag = ntag5linkCappF;
	}
}

/*******************************************************************************
 * Function in case of a NTAG Boost selection, this function will set the default
 *  values for the calculations of the device
 ******************************************************************************/
function BoostSelection() {
	targetQFactorBoost = deftargetQFactorBoost;
	targetImpedanceBoost = detargetImpedanceBoost;
	receivResonanceFreq = defreceivResonanceFreq;
	minHSupport = defminHSupport;
	maxHSupport = defmaxHSupport;
	rxDivRadio = defrxDivRadio;
}

/*******************************************************************************
 * Function to set the autocalculation for L0 called in case of usage of the
 * PN746X Family or the PN5180
 ******************************************************************************/

function checkboxL0() {
	let readerSelec = document.getElementById('readerTypeID').value;

	// Check if the readers are PN746x or Pn518x
	if (readerSelec == 'pn746xOpt' || readerSelec == 'pn5180Opt') {
		// Check if the checkbox has been set
		if (document.getElementById('checkboxAutocalc').checked == true) {
			document.getElementById('checkboxAutocalc').checked = true;
			checkboxStatus = true;
			// Clean the space of the L0 and disable the input field as the value will be autocalculated
			setInput(document.getElementById('L0Field'), '');
			document.getElementById('L0Field').disabled = true;
		} else {
			document.getElementById('checkboxAutocalc').checked = false;
			checkboxStatus = false;
			document.getElementById('L0Field').disabled = false;
		}
	} else {
		alert('This option is only available for the PN7x6x afamily and PN5180');
		document.getElementById('checkboxAutocalc').checked = false;
		checkboxStatus = false;
		document.getElementById('L0Field').disabled = false;
	}

	// Return the status of the checkbox as a flag for validation
	return checkboxStatus;
}

/*******************************************************************************
 *****************************  Other functions ***************************
 ******************************************************************************/

/*******************************************************************************
 * Function to create the snapshot of the web page and download the snapshot
 * as a pdf
 ******************************************************************************/

function downloadPDF() {
	// Creation of the pdf A4 size page
	let pdf = new jsPDF('p', 'mm', 'a4');
	// Position to take
	let position = 0;

	html2canvas(document.body, {
		dpi: 200, // Set to 200 DPI
		scale: 1, // Adjusts your resolution
	}).then((canvas) => {
		// Create the image of the HTML and add it to the pdf
		pdf.addImage(canvas.toDataURL('images/png', 1), 'PNG', 0, position, 210, 295);
		// Save the pdf
		pdf.save('dataFile.pdf');
	});
}

/*******************************************************************************
 * Clean all the variables used
 ******************************************************************************/

function cleanVariables() {
	/* CLEAN READERS */
	avrgLenghtA = 0;
	avrgLenghtB = 0;
	overlapAreaCrossing = 0;
	micro0 = 0;
	e0 = 0;
	LNAValue = 0;
	LNBValue = 0;
	M1 = 0;
	M2 = 0;
	L1 = 0;
	L2 = 0;
	RDC = 0;
	RAC = 0;
	CBridge = 0;
	interTurnCapCTurn = 0;
	electricalLenghtCel = 0;
	inductanceLant = 0;
	inductanceLantMin = 0;
	inductanceLantMax = 0;
	inductanceLantRound = 0;
	inductanceLantMinRound = 0;
	inductanceLantMaxRound = 0;
	inductanceLantScaled = 0;
	inductanceLantMinScaled = 0;
	inductanceLantMaxScaled = 0;

	lant = 0;
	cant0 = 0;
	cant = 0;
	rant0 = 0;
	rant = 0;
	fres0 = 0;
	fres = 0;

	Qa = 0;
	Rs = 0;
	Rpa = 0;
	C0 = 0;
	Rtr = 0;
	Xtr = 0;
	C1 = 0;
	C2 = 0;
	prov1 = 0;
	prov2 = 0;
	prov3 = 0;
	prov4 = 0;

	/* CLEAN BOOST */
	inductanceBoost = 0;
	resistanceBoost = 0;
	capatitanceBoost = 0;
	antennaWidthBoost = 0;
	antennaLenghtBoost = 0;
	noturnsBoost = 0;
	// targetQFactorBoost = 0;
	// targetImpedanceBoost = 0;
	// receivResonanceFreq = 0;
	// minHSupport = 0;
	// maxHSupport = 0;
	// rxDivRadio = 0;
	antennaQFactorBoost = 0;
	achivImpedanceBoost = 0;
	peakIndAntennaVminBoost = 0;
	laLbRxVolminBoost = 0;
	peakIndAntennaVmaxBoost = 0;
	laLbRxVolmaxBoost = 0;
	totalParallelcapBoost = 0;
	dampResRqBoost = 0;
	RqBoost = 0;
	Cp1Boost = 0;
	Cp2Boost = 0;
	CsBoost = 0;
	zaiBoost = 0;
	zarBoost = 0;
	zcaBoost = 0;
	r1Boost = 0;
	volRealBoost = 0;
	raBoost = 0;
	xaBoost = 0;
	x1Boost = 0;
	volImgBoost = 0;
	r2Boost = 0;
	rprBoost = 0;
	x2Boost = 0;
	x2helperVal = 0;
	xprBoost = 0;
	rprBoostTX = 0;
	cptot = 0;
	rpaBoost = 0;
	xp1Boost = 0;
	xp2Boost = 0;
	zrsBoost = 0;
	zisBoost = 0;
	zarBoost2 = 0;
	zaiBoost2 = 0;
	zprBoost = 0;
	zpiBoost = 0;

	/* CLEAN TAGS */
	needCTag = 0;
	CantTag = 0;
	auxCapTag = 0;

	capTag = 0;

	LTag = 0;
	InductanceNeededNoMatchCap = 0;

	errorStr = '\n';
	setInput(document.getElementById('errorLogID'), '');
}

/*******************************************************************************
 *****************************  Button functions ***************************
 ******************************************************************************/

/*******************************************************************************
 * Reset Values of the HTML and clean the values of the readers usage
 ******************************************************************************/

const resetReaders = () => {
	// Clean all the fields in the HTML
	resetInput(document.getElementById('lengthField'));
	resetInput(document.getElementById('widthField'));

	resetInput(document.getElementById('gapTracksField'));
	resetInput(document.getElementById('additionalOverlapField'));
	resetInput(document.getElementById('trackThicknessField'));
	resetInput(document.getElementById('numberOfTurnsField'));
	resetInput(document.getElementById('turnExponentField'));
	resetInput(document.getElementById('pcbThicknessField'));
	resetInput(document.getElementById('epsilonRField'));

	resetInput(document.getElementById('lantField'));
	resetInput(document.getElementById('cantField'));
	resetInput(document.getElementById('rantField'));
	// resetInput(document.getElementById("trackWidthField"));
	resetInput(document.getElementById('selfResField'));

	resetInput(document.getElementById('minField'));
	resetInput(document.getElementById('maxField'));

	resetInput(document.getElementById('QfactorField'));
	resetInput(document.getElementById('targetImpedanceField'));
	resetInput(document.getElementById('L0Field'));
	resetInput(document.getElementById('fEMCField'));
	resetInput(document.getElementById('RsField'));
	resetInput(document.getElementById('C0Field'));

	resetInput(document.getElementById('C1Field'));
	resetInput(document.getElementById('C2Field'));
	resetInput(document.getElementById('L0Field'));
	resetInput(document.getElementById('RsField'));

	if (material == 'AirCoilOpt') {
	} else {
		resetInput(document.getElementById('trackWidthField'));
	}

	// Clean image
	document.getElementById('L0TopVal').innerHTML = ' ';
	document.getElementById('C0M1Val').innerHTML = ' ';
	document.getElementById('C0M2Val').innerHTML = ' ';
	document.getElementById('L0BottomVal').innerHTML = ' ';

	document.getElementById('C1TopVal').innerHTML = ' ';
	document.getElementById('C2M1Val').innerHTML = ' ';
	document.getElementById('C2M2Val').innerHTML = ' ';
	document.getElementById('C1BottomVal').innerHTML = ' ';
	document.getElementById('RsTopVal').innerHTML = ' ';
	document.getElementById('RsBottomVal').innerHTML = ' ';

	document.getElementById('RANTTopVal').innerHTML = ' ';
	document.getElementById('CANTVal').innerHTML = ' ';
	document.getElementById('LANTVal').innerHTML = ' ';

	// Clean the variables of the calculation
	cleanVariables();
	// Clean the error and set the error
	errorStr = '\n';
	setInput(document.getElementById('errorLogID'), '');
};

/*******************************************************************************
 * Selection function main page
 ******************************************************************************/

const selectionMain = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// Check if there is no selection, if there was a tag selected
	if (material != 'SelectOpt' || readerTagSelec != 'SelectOpt') {
		// console.log("Entered selection 1");

		// alert("You'll be redirected to the Tags Page");
		if (readerTagSelec == 'tagTOpt') {
			// console.log("Entered selection 2");
			// Check if the selected tag was an NTAG Boost
			if (tagSelec == 'ntag5BoostOpt') {
				// console.log("Entered selection 3");
				// Keep the value as persistent in case of page changing
				localStorage.setItem('persistentReaderTag', readerTagSelec);
				localStorage.setItem('persistentIC', tagSelec);
				localStorage.setItem('persistentMain', 1);

				if (material == 'AirCoilOpt') {
					// document.getElementById("calculator").innerHTML ='<object style="width: 99.25%; height: 100%" data="tagBoostAirCoil.html"></object>';
					document.getElementById('calculator').src = '/html/assets/tagBoostAirCoil.html';
					// window.location.href = 'tagBoostAirCoil.html';
				} else {
					// document.getElementById("calculator").innerHTML ='<object style="width: 99.25%; height: 100%" data="tagBoostMain.html"></object>';
					document.getElementById('calculator').src = '/html/assets/tagBoostMain.html';
					// window.location.href = 'tagBoostMain.html';
				}
			} else {
				// console.log("Entered selection 4");
				// Keep the value as persistent in case of page changing
				localStorage.setItem('persistentReaderTag', readerTagSelec);
				localStorage.setItem('persistentIC', tagSelec);
				localStorage.setItem('persistentMain', 1);

				if (material == 'AirCoilOpt') {
					// console.log("Entered selection 5");
					// window.location.href = 'tagsAirCoil.html';
					//  document.getElementById("calculator").innerHTML ='<object style="width: 99.25%; height: 100%" data="tagsAirCoil.html"></object>';
					document.getElementById('calculator').src = '/html/assets/tagsAirCoil.html';
				} else {
					// console.log("Entered selection 6");
					// window.location.href = 'tagsMain.html';
					// document.getElementById("calculator").innerHTML = '<object type="text/html" data="tagsMain.html " ></object>';

					// document.getElementById("calculator").innerHTML ='<object style="width: 99.25%; height: 100%" data="tagsMain.html"></object>';
					document.getElementById('calculator').src = '/html/assets/tagsMain.html';
				}
			}
		} else {
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);
			localStorage.setItem('persistentMain', 1);

			if (material == 'AirCoilOpt') {
				// console.log("Entered selection 7");
				// document.getElementById("calculator").innerHTML ='<object style="width: 99.25%; height: 100%" data="readerAirCoil.html"></object>';
				document.getElementById('calculator').src = '/html/assets/readerAirCoil.html';
				// window.location.href = 'readerAirCoil.html';
			} else {
				// console.log("Entered selection 8");
				// document.getElementById("calculator").innerHTML ='<object style="width: 99.25%; height: 100%" data="readersMain.html"></object>';
				document.getElementById('calculator').src = '/html/assets/readersMain.html';
				// window.location.href = 'readersMain.html';
			}
		}
	}

	validateSelection();
};

/*******************************************************************************
 * Selection function button for the reader
 ******************************************************************************/

const selectionReaderConfig = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	resetReaders();

	// Check if there is no selection, if there was a tag selected
	if (material == 'SelectOpt' || readerTagSelec == 'SelectOpt' || readerTagSelec == 'tagTOpt' || readerTagSelec == 'SelectOpt') {
		// alert("You'll be redirected to the Tags Page");
		if (readerTagSelec == 'tagTOpt') {
			// Check if the selected tag was an NTAG Boost
			if (tagSelec == 'ntag5BoostOpt') {
				// Keep the value as persistent in case of page changing
				localStorage.setItem('persistentReaderTag', readerTagSelec);
				localStorage.setItem('persistentIC', tagSelec);

				if (material == 'AirCoilOpt') {
					window.location.href = 'tagBoostAirCoil.html?refresh=1';
				} else {
					window.location.href = 'tagBoostMain.html?refresh=1';
				}
			} else {
				// Keep the value as persistent in case of page changing
				localStorage.setItem('persistentReaderTag', readerTagSelec);
				localStorage.setItem('persistentIC', tagSelec);

				if (material == 'AirCoilOpt') {
					window.location.href = 'tagsAirCoil.html?refresh=1';
				} else {
					window.location.href = 'tagsMain.html?refresh=1';
				}
			}
		}
	}

	// Readers selection
	else {
		if (material == 'AirCoilOpt') {
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);
			window.location.href = 'readerAirCoil.html?refresh=1';
		} else {
			// Check the material and get the default values
			materialSelection();
			// Check the reader and get  the defauls values
			ReaderSelection();
			// Get the values from the input fields
			setInput(document.getElementById('lengthField'), defaultLenght);
			setInput(document.getElementById('widthField'), defaultWidth);
			setInput(document.getElementById('trackWidthField'), defaultTrackWidth);
			setInput(document.getElementById('gapTracksField'), defaultgapTracks);
			setInput(document.getElementById('additionalOverlapField'), defaultAdditionalOverlap);
			setInput(document.getElementById('trackThicknessField'), defaultTrackThickness);
			setInput(document.getElementById('numberOfTurnsField'), defaultNumberOfTurns);
			setInput(document.getElementById('turnExponentField'), defaultTurnExponent);
			setInput(document.getElementById('pcbThicknessField'), defaultPCBThickness);
			setInput(document.getElementById('epsilonRField'), defaultEpsilonR);
			setInput(document.getElementById('QfactorField'), defaultQ);
			setInput(document.getElementById('targetImpedanceField'), defaultTI);
			setInput(document.getElementById('fEMCField'), defaultFEMC);
			setInput(document.getElementById('L0Field'), defaultL0);
			setInput(document.getElementById('errorLogID'), '');
		}
	}
};

/*******************************************************************************
 * Selection function button for the reader Air Coil
 ******************************************************************************/

const selectionReaderConfigAir = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// console.log("Debug 1 ");
	// Check if there is no selection, if there was a tag selected
	if (material == 'SelectOpt' || readerTagSelec == 'SelectOpt' || readerTagSelec == 'tagTOpt' || readerTagSelec == 'SelectOpt') {
		// alert("You'll be redirected to the Tags Page");
		if (readerTagSelec == 'tagTOpt') {
			// Check if the selected tag was an NTAG Boost
			if (tagSelec == 'ntag5BoostOpt') {
				// Keep the value as persistent in case of page changing
				localStorage.setItem('persistentReaderTag', readerTagSelec);
				localStorage.setItem('persistentIC', tagSelec);

				if (material == 'AirCoilOpt') {
					window.location.href = 'tagBoostAirCoil.html?refresh=1';
				} else {
					window.location.href = 'tagBoostMain.html?refresh=1';
				}
			} else {
				// Keep the value as persistent in case of page changing
				localStorage.setItem('persistentReaderTag', readerTagSelec);
				localStorage.setItem('persistentIC', tagSelec);

				if (material == 'AirCoilOpt') {
					window.location.href = 'tagsAirCoil.html?refresh=1';
				} else {
					window.location.href = 'tagsMain.html?refresh=1';
				}
			}
		}
	}
	// Readers selection
	else {
		if (material == 'AirCoilOpt') {
			// localStorage.setItem("persistentReaderTag", readerTagSelec);
			// localStorage.setItem("persistentIC", readerSelec);

			resetReaders();
			setInput(document.getElementById('AWGID'), '35_5Opt');
			checkAirCoil();
			// console.log("Debug 2 ");

			// Check the material and get the default values
			materialSelection();
			// Check the reader and get  the defauls values
			ReaderSelection();
			// Get the values from the input fields
			setInput(document.getElementById('lengthField'), defaultLenght);
			setInput(document.getElementById('widthField'), defaultWidth);
			// setInput(document.getElementById("trackWidthField"), defaultTrackWidth);
			// setInput(document.getElementById("gapTracksField"), defaultgapTracks);
			setInput(document.getElementById('additionalOverlapField'), defaultAdditionalOverlap);
			// setInput(document.getElementById("trackThicknessField"), defaultTrackThickness);
			setInput(document.getElementById('numberOfTurnsField'), defaultNumberOfTurns);
			setInput(document.getElementById('turnExponentField'), defaultTurnExponent);
			setInput(document.getElementById('pcbThicknessField'), defaultPCBThickness);
			setInput(document.getElementById('epsilonRField'), defaultEpsilonR);

			// setInput(document.getElementById("trackThicknessField"), "");
			// setInput(document.getElementById("gapTracksField"), "");

			setInput(document.getElementById('QfactorField'), defaultQ);
			setInput(document.getElementById('targetImpedanceField'), defaultTI);
			setInput(document.getElementById('fEMCField'), defaultFEMC);
			setInput(document.getElementById('L0Field'), defaultL0);
			setInput(document.getElementById('errorLogID'), '');
		} else {
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);
			window.location.href = 'readersMain.html?refresh=1';
		}
	}
};

/*******************************************************************************
 * Selection function button for the tags (not boost)
 ******************************************************************************/

const selectionTagsConfig = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// Check if there is no selection, if there was a a reader or NTAG boost selected
	if (
		material == 'SelectOpt' ||
		readerTagSelec == 'SelectOpt' ||
		(readerTagSelec == 'tagTOpt' && tagSelec == 'ntag5BoostOpt') ||
		readerTagSelec == 'SelectOpt' ||
		readerTagSelec == 'readerTOpt'
	) {
		// In case of the reader selection
		if (readerTagSelec == 'readerTOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);

			if (material == 'AirCoilOpt') {
				// Redirect to the Readers Page
				window.location.href = 'readerAirCoil.html?refresh=1';
			} else {
				// Redirect to the Readers Page
				window.location.href = 'readersMain.html?refresh=1';
			}
		}
		// In case of a Boost selection
		if (tagSelec == 'ntag5BoostOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);

			if (material == 'AirCoilOpt') {
				// Redirect to the Boost Page
				window.location.href = 'tagBoostAirCoil.html?refresh=1';
			} else {
				// Redirect to the Boost Page
				window.location.href = 'tagBoostMain.html?refresh=1';
			}
		}
	}
	// Tags selection
	else {
		if (material == 'AirCoilOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);
			window.location.href = 'tagsAirCoil.html?refresh=1';
		} else {
			resetTags();
			// Check the material and get the default values
			materialSelection();

			// Check the tag and get  the defauls values
			TagSelection();
			// Get the values from the input fields
			setInput(document.getElementById('lengthField'), defaultLenght);
			setInput(document.getElementById('widthField'), defaultWidth);
			setInput(document.getElementById('trackWidthField'), defaultTrackWidth);
			setInput(document.getElementById('gapTracksField'), defaultgapTracks);
			setInput(document.getElementById('additionalOverlapField'), defaultAdditionalOverlap);
			setInput(document.getElementById('trackThicknessField'), defaultTrackThickness);
			setInput(document.getElementById('numberOfTurnsField'), defaultNumberOfTurns);
			setInput(document.getElementById('turnExponentField'), defaultTurnExponent);
			setInput(document.getElementById('pcbThicknessField'), defaultPCBThickness);
			setInput(document.getElementById('epsilonRField'), defaultEpsilonR);
			setInput(document.getElementById('errorLogID'), '');
		}
	}
};

/*******************************************************************************
 * Selection function button for the tags (not boost) Air coil
 ******************************************************************************/

const selectionTagsConfigAir = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// Check if there is no selection, if there was a a reader or NTAG boost selected
	if (
		material == 'SelectOpt' ||
		readerTagSelec == 'SelectOpt' ||
		(readerTagSelec == 'tagTOpt' && tagSelec == 'ntag5BoostOpt') ||
		readerTagSelec == 'SelectOpt' ||
		readerTagSelec == 'readerTOpt'
	) {
		// In case of the reader selection
		if (readerTagSelec == 'readerTOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);
			// Redirect to the Readers Page
			if (material == 'AirCoilOpt') {
				window.location.href = 'readerAirCoil.html?refresh=1';
			} else {
				window.location.href = 'readersMain.html?refresh=1';
			}
		}
		// In case of a Boost selection
		if (tagSelec == 'ntag5BoostOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);
			// Redirect to the Boost Page
			if (material == 'AirCoilOpt') {
				window.location.href = 'tagBoostAirCoil.html?refresh=1';
			} else {
				window.location.href = 'tagBoostMain.html?refresh=1';
			}
		}
	}
	// Tags selection
	else {
		if (material == 'AirCoilOpt') {
			resetTags();
			// Check the material and get the default values
			materialSelection();

			// Check the tag and get  the defauls values
			TagSelection();
			setInput(document.getElementById('AWGID'), '35_5Opt');
			checkAirCoil();
			// Get the values from the input fields
			setInput(document.getElementById('lengthField'), defaultLenght);
			setInput(document.getElementById('widthField'), defaultWidth);

			setInput(document.getElementById('additionalOverlapField'), defaultAdditionalOverlap);

			setInput(document.getElementById('numberOfTurnsField'), defaultNumberOfTurns);
			setInput(document.getElementById('turnExponentField'), defaultTurnExponent);
			setInput(document.getElementById('pcbThicknessField'), defaultPCBThickness);
			setInput(document.getElementById('epsilonRField'), defaultEpsilonR);

			// setInput(document.getElementById("trackThicknessField"), "");
			// setInput(document.getElementById("gapTracksField"), "");
			setInput(document.getElementById('errorLogID'), '');
		} else {
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);
			window.location.href = 'tagsMain.html?refresh=1';
		}
	}
};
/*******************************************************************************
 * Selection function button for the NTAG Boost
 ******************************************************************************/

const selectionTagBoostConfig = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// Check if there is no selection, if there was a a reader or tag selected
	if (
		material == 'SelectOpt' ||
		readerTagSelec == 'SelectOpt' ||
		(readerTagSelec == 'tagTOpt' && tagSelec !== 'ntag5BoostOpt') ||
		readerTagSelec == 'SelectOpt' ||
		readerTagSelec == 'readerTOpt'
	) {
		// In case of a reader selection
		if (readerTagSelec == 'readerTOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);

			if (material == 'AirCoilOpt') {
				// Redirect to the Readers Page
				window.location.href = 'readerAirCoil.html?refresh=1';
			} else {
				// Redirect to the Readers Page
				window.location.href = 'readersMain.html?refresh=1';
			}
		}
		// In case of a tag different from the NTAG Boost
		else {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);

			// Redirect to the Tags Page
			if (material == 'AirCoilOpt') {
				window.location.href = 'tagsAirCoil.html?refresh=1';
			} else {
				window.location.href = 'tagsMain.html?refresh=1';
			}
		}
	} else {
		// console.log("material:  " + material);

		if (material == 'AirCoilOpt') {
			// console.log("enter debug:  ");
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);
			window.location.href = 'tagBoostAirCoil.html?refresh=1';
		} else {
			// Check the material and get the default values
			materialSelection();
			// Fill the default values
			BoostSelection();
			// checkAirCoil();
			// Fill the fields with the default values
			setInput(document.getElementById('lengthField'), defaultLenght);
			setInput(document.getElementById('widthField'), defaultWidth);
			setInput(document.getElementById('trackWidthField'), defaultTrackWidth);
			setInput(document.getElementById('gapTracksField'), defaultgapTracks);
			setInput(document.getElementById('additionalOverlapField'), defaultAdditionalOverlap);
			setInput(document.getElementById('trackThicknessField'), defaultTrackThickness);
			setInput(document.getElementById('numberOfTurnsField'), defaultNumberOfTurns);
			setInput(document.getElementById('turnExponentField'), defaultTurnExponent);
			setInput(document.getElementById('pcbThicknessField'), defaultPCBThickness);
			setInput(document.getElementById('epsilonRField'), defaultEpsilonR);

			setInput(document.getElementById('QfactorField'), targetQFactorBoost);
			setInput(document.getElementById('targetImpedanceField'), targetImpedanceBoost);
			setInput(document.getElementById('receiverResFreqField'), receivResonanceFreq);
			setInput(document.getElementById('MinHFieldField'), minHSupport);
			setInput(document.getElementById('MaxHFieldField'), maxHSupport);
			setInput(document.getElementById('RxDivisionRadioField'), rxDivRadio);

			setInput(document.getElementById('errorLogID'), '');
		}
	}
};

/*******************************************************************************
 * Selection function button for the NTAG Boost Air
 ******************************************************************************/

const selectionTagBoostConfigAir = () => {
	// Get the values of the dropdown
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// Check if there is no selection, if there was a a reader or tag selected
	if (
		material == 'SelectOpt' ||
		readerTagSelec == 'SelectOpt' ||
		(readerTagSelec == 'tagTOpt' && tagSelec !== 'ntag5BoostOpt') ||
		readerTagSelec == 'SelectOpt' ||
		readerTagSelec == 'readerTOpt'
	) {
		// In case of a reader selection
		if (readerTagSelec == 'readerTOpt') {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', readerSelec);

			if (material == 'AirCoilOpt') {
				// Redirect to the Readers Page
				window.location.href = 'readerAirCoil.html?refresh=1';
			} else {
				// Redirect to the Readers Page
				window.location.href = 'readersMain.html?refresh=1';
			}
		}
		// In case of a tag different from the NTAG Boost
		else {
			// Keep the value as persistent in case of page changing
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);
			// Redirect to the Tags Page
			if (material == 'AirCoilOpt') {
				window.location.href = 'tagsAirCoil.html?refresh=1';
			} else {
				window.location.href = 'tagsMain.html?refresh=1';
			}
		}
	} else {
		if (material == 'AirCoilOpt') {
			resetNtagBoost();

			// Check the material and get the default values
			materialSelection();
			// Fill the default values
			BoostSelection();
			setInput(document.getElementById('AWGID'), '35_5Opt');
			checkAirCoil();
			// Fill the fields with the default values
			setInput(document.getElementById('lengthField'), defaultLenght);
			setInput(document.getElementById('widthField'), defaultWidth);
			// setInput(document.getElementById("trackWidthField"), defaultTrackWidth);
			// setInput(document.getElementById("gapTracksField"), defaultgapTracks);
			setInput(document.getElementById('additionalOverlapField'), defaultAdditionalOverlap);
			// setInput(document.getElementById("trackThicknessField"), defaultTrackThickness);
			setInput(document.getElementById('numberOfTurnsField'), defaultNumberOfTurns);
			setInput(document.getElementById('turnExponentField'), defaultTurnExponent);
			setInput(document.getElementById('pcbThicknessField'), defaultPCBThickness);
			setInput(document.getElementById('epsilonRField'), defaultEpsilonR);

			// setInput(document.getElementById("trackThicknessField"), "");
			// setInput(document.getElementById("gapTracksField"), "");

			setInput(document.getElementById('QfactorField'), targetQFactorBoost);
			setInput(document.getElementById('targetImpedanceField'), targetImpedanceBoost);
			setInput(document.getElementById('receiverResFreqField'), receivResonanceFreq);
			setInput(document.getElementById('MinHFieldField'), minHSupport);
			setInput(document.getElementById('MaxHFieldField'), maxHSupport);
			setInput(document.getElementById('RxDivisionRadioField'), rxDivRadio);

			setInput(document.getElementById('errorLogID'), '');
		} else {
			localStorage.setItem('persistentReaderTag', readerTagSelec);
			localStorage.setItem('persistentIC', tagSelec);
			window.location.href = 'index_boost.html?refresh=1';
		}
	}
};

/*******************************************************************************
 * Function for the antenna sythesis calculation
 ******************************************************************************/
const antennaSynthesisAir = () => {
	let AGW = document.getElementById('AWGID').value;
	// console.log("AGW:  " + AGW);
	if (AGW == 'SelectOpt') {
		alert('Please select one AWG option');
	} else {
		setInput(document.getElementById('errorLogID'), '');
		readerCalcSynthesis();
	}
};

/*******************************************************************************
 * Function for the antenna sythesis calculation
 ******************************************************************************/
const antennaSynthesis = () => {
	setInput(document.getElementById('errorLogID'), '');
	readerCalcSynthesis();
};

/*******************************************************************************
 * Function for the antenna tuning calculation
 ******************************************************************************/

const matchingNetwork = () => {
	setInput(document.getElementById('errorLogID'), '');
	readerCalcMatching();
};

/*******************************************************************************
 *********************************    Readers    *******************************
 ******************************************************************************/

/*******************************************************************************
 * Function to get the filed values of the antenna charaterisitc for the
 * synthesis
 ******************************************************************************/
function getSynthValues() {
	/*     lengthFieldValue = parseFloat(getInputValue(document.getElementById("lengthField")));
		widthFieldValue = parseFloat(getInputValue(document.getElementById("widthField")));
		trackWidthFieldValue = parseFloat(getInputValue(document.getElementById("trackWidthField")));
		gapTracksFieldValue = parseFloat(getInputValue(document.getElementById("gapTracksField")));
		additionalOverlapFieldValue = parseFloat(getInputValue(document.getElementById("additionalOverlapField")));
		trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById("trackThicknessField")));
		numberOfTurnsFieldValue = parseFloat(getInputValue(document.getElementById("numberOfTurnsField")));
		turnExponentFieldValue = parseFloat(getInputValue(document.getElementById("turnExponentField")));
		pcbThicknessFieldValue = parseFloat(getInputValue(document.getElementById("pcbThicknessField")));
		epsilonRFieldValue = parseFloat(getInputValue(document.getElementById("epsilonRField")));

	 */

	// Parse values to float
	lengthFieldValue = parseFloat(getInputValue(document.getElementById('lengthField')));
	widthFieldValue = parseFloat(getInputValue(document.getElementById('widthField')));

	additionalOverlapFieldValue = parseFloat(getInputValue(document.getElementById('additionalOverlapField')));

	numberOfTurnsFieldValue = parseFloat(getInputValue(document.getElementById('numberOfTurnsField')));
	turnExponentFieldValue = parseFloat(getInputValue(document.getElementById('turnExponentField')));
	pcbThicknessFieldValue = parseFloat(getInputValue(document.getElementById('pcbThicknessField')));
	epsilonRFieldValue = parseFloat(getInputValue(document.getElementById('epsilonRField')));

	// console.log("material:  " + material);
	if (material == 'AirCoilOpt') {
		checkAirCoil();
		// pcbThicknessFieldValue = 0.001;
		// epsilonRFieldValue = 1;
	} else {
		trackWidthFieldValue = parseFloat(getInputValue(document.getElementById('trackWidthField')));
		gapTracksFieldValue = parseFloat(getInputValue(document.getElementById('gapTracksField')));
		trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById('trackThicknessField')));
	}

	// console.log("trackWidthFieldValue:  " + trackWidthFieldValue);
	// console.log("gapTracksFieldValue:  " + gapTracksFieldValue);
	// console.log("trackThicknessFieldValue:  " + trackThicknessFieldValue);
	// console.log("pcbThicknessFieldValue:  " + pcbThicknessFieldValue);
	// console.log("epsilonRFieldValue:  " + epsilonRFieldValue);
}

/*******************************************************************************
 * Function to get the filed values of the antenna charaterisitc for the
 * tuning of the antenna
 ******************************************************************************/
function getMatchingValues() {
	lengthFieldValue = parseFloat(getInputValue(document.getElementById('lengthField')));
	widthFieldValue = parseFloat(getInputValue(document.getElementById('widthField')));
	// trackWidthFieldValue = parseFloat(getInputValue(document.getElementById("trackWidthField")));
	// gapTracksFieldValue = parseFloat(getInputValue(document.getElementById("gapTracksField")));
	additionalOverlapFieldValue = parseFloat(getInputValue(document.getElementById('additionalOverlapField')));
	// trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById("trackThicknessField")));
	numberOfTurnsFieldValue = parseFloat(getInputValue(document.getElementById('numberOfTurnsField')));
	turnExponentFieldValue = parseFloat(getInputValue(document.getElementById('turnExponentField')));
	pcbThicknessFieldValue = parseFloat(getInputValue(document.getElementById('pcbThicknessField')));
	epsilonRFieldValue = parseFloat(getInputValue(document.getElementById('epsilonRField')));

	if (material == 'AirCoilOpt') {
		checkAirCoil();
	} else {
		trackWidthFieldValue = parseFloat(getInputValue(document.getElementById('trackWidthField')));
		gapTracksFieldValue = parseFloat(getInputValue(document.getElementById('gapTracksField')));
		trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById('trackThicknessField')));
	}

	QfactorFieldValue = parseFloat(getInputValue(document.getElementById('QfactorField')));
	targetImpedanceFieldValue = parseFloat(getInputValue(document.getElementById('targetImpedanceField')));
	fEMCFieldValue = parseFloat(getInputValue(document.getElementById('fEMCField')));
	L0FieldValue = parseFloat(getInputValue(document.getElementById('L0Field')));
}

/*******************************************************************************
 * Function the filed values of the antenna characteristic for the  synthesis
 ******************************************************************************/
function SynthesisFillValues() {
	// Fill the fields with the values
	setInput(document.getElementById('lantField'), inductanceLantRound);
	setInput(document.getElementById('cantField'), cant);
	setInput(document.getElementById('rantField'), rant);
	setInput(document.getElementById('selfResField'), fres);
	setInput(document.getElementById('minField'), inductanceLantMinRound);
	setInput(document.getElementById('maxField'), inductanceLantMaxRound);
	// Verify the values filled
	checkWarningsSynthFill();
}

/*******************************************************************************
 * Function the filed values of the antenna characteristic for the tuning
 ******************************************************************************/

function MatchingFillValues() {
	// Fill the fields with the values
	setInput(document.getElementById('lantField'), inductanceLantRound);
	setInput(document.getElementById('cantField'), cant);
	setInput(document.getElementById('rantField'), rant);
	setInput(document.getElementById('selfResField'), fres);

	setInput(document.getElementById('minField'), inductanceLantMinRound);
	setInput(document.getElementById('maxField'), inductanceLantMaxRound);

	setInput(document.getElementById('RsField'), Rs.toFixed(2));
	setInput(document.getElementById('C0Field'), C0.toFixed(1));
	setInput(document.getElementById('C1Field'), C1);
	setInput(document.getElementById('C2Field'), C2);

	// Verify the warnings of the values
	checkWarningsFill2Match();
	// Fill the image with the calculated values
	document.getElementById('L0TopVal').innerHTML = L0FieldValue + ' nH';
	document.getElementById('C0M1Val').innerHTML = C0.toFixed(1) + ' pF';
	document.getElementById('C0M2Val').innerHTML = C0.toFixed(1) + ' pF';
	document.getElementById('L0BottomVal').innerHTML = L0FieldValue + ' nH';

	document.getElementById('C1TopVal').innerHTML = C1 + ' pF';
	document.getElementById('C2M1Val').innerHTML = C2 + ' pF';
	document.getElementById('C2M2Val').innerHTML = C2 + ' pF';
	document.getElementById('C1BottomVal').innerHTML = C1 + ' pF';
	document.getElementById('RsTopVal').innerHTML = Rs.toFixed(2) + ' &ohm;';
	document.getElementById('RsBottomVal').innerHTML = Rs.toFixed(2) + ' &ohm;';

	document.getElementById('RANTTopVal').innerHTML = rant + ' &ohm;';
	document.getElementById('CANTVal').innerHTML = cant + ' pF';
	document.getElementById('LANTVal').innerHTML = inductanceLantRound + ' nH';
}

/*******************************************************************************
 *************************    Calculation Readers    ***************************
 ******************************************************************************/

/*******************************************************************************
 * Calculate the antenna synthesis
 ******************************************************************************/

function readerCalcSynthesis() {
	// Clean variables
	cleanVariables();
	// Get the values
	getSynthValues();

	// Calculate values
	equivalentDiameter = 2 * Math.sqrt((trackWidthFieldValue * trackThicknessFieldValue) / Math.PI);
	avrgLenghtA =
		1000 *
		Math.sqrt(
			((lengthFieldValue * lengthFieldValue) / 1000000 +
				(lengthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000) *
					(lengthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000)) /
				2,
		);
	avrgLenghtB =
		1000 *
		Math.sqrt(
			((widthFieldValue * widthFieldValue) / 1000000 +
				(widthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000) *
					(widthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000)) /
				2,
		);
	overlapAreaCrossing = (trackWidthFieldValue / 1000) * (trackWidthFieldValue / 1000) * numberOfTurnsFieldValue;
	micro0 = (4 * Math.PI) / 10000000;
	e0 = 8.854187817 / 1000000000000;
	LNAValue = Math.log(
		(2 * avrgLenghtA * avrgLenghtB) /
			1000000 /
			((equivalentDiameter / 1000000) *
				(avrgLenghtA / 1000 + Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + avrgLenghtB * (avrgLenghtB / 1000000)))),
	);
	LNBValue = Math.log(
		(2 * avrgLenghtA * avrgLenghtB) /
			1000000 /
			((equivalentDiameter / 1000000) *
				(avrgLenghtB / 1000 + Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + avrgLenghtB * (avrgLenghtB / 1000000)))),
	);
	M1 =
		(micro0 / (2 * Math.PI)) *
		((avrgLenghtA / 1000) * LNAValue -
			2 * (avrgLenghtB / 1000) +
			Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + (avrgLenghtB * avrgLenghtB) / 1000000));
	M2 =
		(micro0 / (2 * Math.PI)) *
		((avrgLenghtB / 1000) * LNBValue -
			2 * (avrgLenghtA / 1000) +
			Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + (avrgLenghtB * avrgLenghtB) / 1000000));
	L1 = (micro0 * avrgLenghtA) / 1000 / 16 / Math.PI;
	L2 = (micro0 * avrgLenghtB) / 1000 / 16 / Math.PI;
	RDC =
		((1.72 / 100) *
			(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
				2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000))) /
		((trackThicknessFieldValue / 1000) * (trackWidthFieldValue / 1000));
	RAC = RDC / (((18 / 1000000) * 4) / (equivalentDiameter / 1000000));
	CBridge = (e0 * epsilonRFieldValue * (additionalOverlapFieldValue + overlapAreaCrossing)) / 1000000 / (pcbThicknessFieldValue / 1000);
	interTurnCapCTurn =
		((((2 * (numberOfTurnsFieldValue - 1) * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
			2 * (numberOfTurnsFieldValue - 2) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000)) *
			trackThicknessFieldValue) /
			1000000 /
			(gapTracksFieldValue / 1000000)) *
			epsilonRFieldValue *
			e0) /
		numberOfTurnsFieldValue;

	inductanceLant = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, turnExponentFieldValue);
	inductanceLantMin = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, minLantVal);
	inductanceLantMax = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, maxLantVal);

	inductanceLantScaled = (inductanceLant * 1000000).toFixed(3);
	inductanceLantMinScaled = (inductanceLantMin * 1000000).toFixed(3);
	inductanceLantMaxScaled = (inductanceLantMax * 1000000).toFixed(3);
	inductanceLantRound = inductanceLantScaled * 1000;
	inductanceLantMinRound = inductanceLantMinScaled * 1000;
	inductanceLantMaxRound = inductanceLantMaxScaled * 1000;

	electricalLenghtCel =
		(2 *
			(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
				2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000)) *
			(2 *
				(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
					2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000))) *
			micro0 *
			e0 *
			epsilonRFieldValue) /
		(4 * inductanceLant * Math.PI * Math.PI);

	lant = inductanceLant;

	cant0 = CBridge + interTurnCapCTurn + electricalLenghtCel;
	cant = (cant0 * 1000000000000).toFixed(1);
	rant = RAC.toFixed(2);
	fres0 = 1 / (2 * Math.PI * Math.sqrt(inductanceLant * cant0));
	fres = Math.round(fres0 / 1000000);

	// console.log("Lenght:  " + lengthFieldValue);
	// console.log("Width:  " + widthFieldValue);
	// console.log("Track width:" + trackWidthFieldValue);
	// console.log("Gap: " + gapTracksFieldValue);
	// console.log("Additional Overlap : " + additionalOverlapFieldValue);
	// console.log("Track Thickness: " + trackThicknessFieldValue);
	// console.log("Number of turns: " + numberOfTurnsFieldValue);
	// console.log("Turn exp: " + turnExponentFieldValue);
	// console.log("PCB thickness: " + pcbThicknessFieldValue);
	// console.log("er: " + epsilonRFieldValue);

	// console.log("equi diameter: " + equivalentDiameter);
	// console.log("avrg lenght a: " + avrgLenghtA);
	// console.log("avrg width b :  " + avrgLenghtB);
	// console.log("overlap area crossing: " + overlapAreaCrossing);
	// console.log("u0: " + micro0);
	// console.log("e0: " + e0);
	// console.log("lna: " + LNAValue);
	// console.log("lnb: " + LNBValue);
	// console.log("M1: " + M1);
	// console.log("M2:" + M2);
	// console.log("L1:" + L1);
	// console.log("L2: " + L2);
	// console.log("RDC: " + RDC);
	// console.log("RAC: " + RAC);
	// console.log("Cbridge: " + CBridge);
	// console.log("Cturn: " + interTurnCapCTurn);
	// console.log("cel: " + electricalLenghtCel);
	// //console.log("inductance: " + inductanceLant);

	// console.log("Lant: " + inductanceLant);
	// console.log("Lantmin: " + inductanceLantMin);
	// console.log("Lantmax: " + inductanceLantMax);
	// console.log("Lantscale: " + inductanceLantScaled);
	// console.log("Lantscalemin: " + inductanceLantMinScaled);
	// console.log("Lantscalemax: " + inductanceLantMaxScaled);
	// console.log("Lantscaleround: " + inductanceLantRound);
	// console.log("LantscaleminRound: " + inductanceLantMinRound);
	// console.log("LantscalemaxRound: " + inductanceLantMaxRound);

	// console.log("cant0: " + cant0);
	// console.log("cant: " + cant);
	// console.log("rant: " + rant);
	// console.log("fres0: " + fres0);
	// console.log("fres: " + fres);

	// Check warnings and fill values
	checkWarningsCalcSynth();
	SynthesisFillValues();
	checkWarningsCalcSynth();
}

function readerCalcMatching() {
	// Clean variables
	cleanVariables();
	// Get values
	getMatchingValues();
	// Calculate antenna parameters
	readerCalcSynthesis();

	let readerSelec = document.getElementById('readerTypeID').value;

	// Check if the checkbox is selected
	if (checkboxStatus == true && (readerSelec == 'pn746xOpt' || readerSelec == 'pn5180Opt')) {
		L0FieldValue = inductanceLantRound / 2 - (inductanceLantRound / 2) * 0.1;
		setInput(document.getElementById('L0Field'), L0FieldValue);
	}
	// If the checkbox is not selected
	else {
		L0FieldValue = parseFloat(getInputValue(document.getElementById('L0Field')));
	}

	// Calculations
	Qa = (omega * inductanceLantRound * 0.000000001) / rant;
	Rs = 0.5 * ((omega * inductanceLantRound * 0.000000001) / QfactorFieldValue - rant);

	let rapa1;
	let rpa2;
	let rpa3;
	let rpa4;
	let rpa5;
	Rpa = (omega * inductanceLantRound * 0.000000001 * (omega * inductanceLantRound * 0.000000001)) / (parseFloat(rant) + 2 * Rs);

	rapa1 = omega * inductanceLantRound * 0.000000001;
	rapa2 = omega * inductanceLantRound * 0.000000001;
	rapa3 = parseFloat(rant) + 2 * Rs;
	rapa4 = rapa1 * rapa2;
	rapa5 = rapa4 / rapa3;

	C0 = 1000000000000 / (Math.pow(2 * Math.PI * fEMCFieldValue * 1000000, 2) * L0FieldValue * 0.000000001);
	prov1 = 1 - omega * omega * L0FieldValue * 0.000000001 * C0 * 0.000000000001;
	prov2 = prov1 * prov1;
	prov3 = ((omega * targetImpedanceFieldValue) / 2) * C0 * 0.000000000001;
	prov4 = prov3 * prov3;
	Rtr = targetImpedanceFieldValue / (prov2 + prov4);
	Xtr =
		2 *
		omega *
		((L0FieldValue * 0.000000001 * prov1 - ((targetImpedanceFieldValue * targetImpedanceFieldValue) / 4) * C0 * 0.000000000001) /
			(prov2 + prov4));
	C1 = ((1 / (omega * (Math.sqrt((Rtr * Rpa) / 4) + Xtr / 2))) * 1000000000000).toFixed(1);
	C2 = (
		(1 / ((omega * omega * inductanceLantRound * 0.000000001) / 2) - 1 / (omega * Math.sqrt((Rtr * Rpa) / 4)) - 2 * cant * 0.000000000001) *
		1000000000000
	).toFixed(1);

	// console.log("rapa1:  " + rapa1);
	// console.log("rapa2:  " + rapa2);
	// console.log("rapa3:  " + rapa3);
	// console.log("rapa4:  " + rapa4);
	// console.log("rapa5  " + rapa5);
	// console.log("omega:  " + omega);
	// console.log("nfc:  " + NFCFreq);
	// console.log("prov1:  " + prov1);
	// console.log("prov2:  " + prov2);
	// console.log("prov3:  " + prov3);
	// console.log("prov4:  " + prov4);
	// console.log("Qa:  " + Qa);
	// console.log("Rs:  " + Rs);
	// console.log("Rpa:  " + Rpa);
	// console.log("C0:  " + C0);
	// console.log("Rtr:  " + Rtr);
	// console.log("Xtr:  " + Xtr);
	// console.log("C1:  " + C1);
	// console.log("C2:  " + C2);

	// Check warnings
	checkWarningsCalcMatch();
	// Fill Values
	MatchingFillValues();
	// Check the L0 value for PN746x and PN5180
	if (readerSelec == 'pn746xOpt' || readerSelec == 'pn5180Opt') {
		checkWarningsFillMatch();
	}
}

/*******************************************************************************
 *******************************    Warnings    ********************************
 ******************************************************************************/

/*******************************************************************************
 * Check the warning in case the Fres < 30MHz
 ******************************************************************************/
function checkWarningsCalcSynth() {
	if (fres < 30) {
		errorStr = errorStr + 'The self resonance frequency of the antenna coil is low. This can cause tuning problems. \n';
		setInput(document.getElementById('errorLogID'), '');
		setInput(document.getElementById('errorLogID'), errorStr);
	}
}

/*******************************************************************************
 * Check the warning in case the Rs < 0
 ******************************************************************************/
function checkWarningsCalcMatch() {
	checkWarningsCalcSynth();

	if (Rs < 0) {
		errorStr = errorStr + 'A negative damping resistor is not possible! Decrease the required Q-factor or the antenna coil losses!. \n';
		setInput(document.getElementById('errorLogID'), '');
		setInput(document.getElementById('errorLogID'), errorStr);
	}
}
/*******************************************************************************
 * Check the warning in case the (fEMC cut off < 15MHz) and (L0 < Lant/2-10%)
 ******************************************************************************/
function checkWarningsFillMatch() {
	if (L0FieldValue < inductanceLantRound / 2 - (inductanceLantRound / 2) * 0.1) {
		errorStr = errorStr + 'The inductance of L0 might be to low: this can cause the DPC correlation to fail. \n';
		setInput(document.getElementById('errorLogID'), '');
		setInput(document.getElementById('errorLogID'), errorStr);
	}
}
/*******************************************************************************
 * Check the warning in case the (fEMC cut off < 14.3MHz)
 ******************************************************************************/
function checkWarningsFill2Match() {
	if (fEMCFieldValue < 14.3) {
		errorStr = errorStr + 'The fEMC cut off might be to low. \n';
		setInput(document.getElementById('errorLogID'), '');
		setInput(document.getElementById('errorLogID'), errorStr);
	}
}
/*******************************************************************************
 * Check the warning in case ( w < 200脗碌m) and (g < 200脗碌m)
 ******************************************************************************/
function checkWarningsSynthFill() {
	if (gapTracksFieldValue < 200) {
		errorStr = errorStr + 'Too narrow gaps can cause too high capacitance and too low self resonance frequency. \n';
		setInput(document.getElementById('errorLogID'), '');
		setInput(document.getElementById('errorLogID'), errorStr);
	}
	if (trackWidthFieldValue < 200) {
		errorStr = errorStr + 'Too narrow tracks can cause too high losses. \n';
		setInput(document.getElementById('errorLogID'), '');
		setInput(document.getElementById('errorLogID'), errorStr);
	}
}

/*******************************************************************************
 *****************************    NTAG BOOST    ********************************
 ******************************************************************************/

/*******************************************************************************
 * Reset of the fileds on the NTAG Boost
 ******************************************************************************/

const resetNtagBoost = () => {
	// Clean fields
	resetInput(document.getElementById('lengthField'));
	resetInput(document.getElementById('widthField'));

	resetInput(document.getElementById('gapTracksField'));
	resetInput(document.getElementById('additionalOverlapField'));
	resetInput(document.getElementById('trackThicknessField'));
	resetInput(document.getElementById('numberOfTurnsField'));
	resetInput(document.getElementById('turnExponentField'));
	resetInput(document.getElementById('pcbThicknessField'));
	resetInput(document.getElementById('epsilonRField'));

	if (material == 'AirCoilOpt') {
		setInput(document.getElementById('AWGID'), 'SelectOpt');
	} else {
		resetInput(document.getElementById('trackWidthField'));
	}

	resetInput(document.getElementById('lantField'));
	resetInput(document.getElementById('cantField'));
	resetInput(document.getElementById('rantField'));
	resetInput(document.getElementById('selfResField'));

	resetInput(document.getElementById('minField'));
	resetInput(document.getElementById('maxField'));

	resetInput(document.getElementById('QfactorField'));
	resetInput(document.getElementById('targetImpedanceField'));
	resetInput(document.getElementById('receiverResFreqField'));
	resetInput(document.getElementById('MinHFieldField'));
	resetInput(document.getElementById('MaxHFieldField'));
	resetInput(document.getElementById('RxDivisionRadioField'));

	resetInput(document.getElementById('RqField'));
	resetInput(document.getElementById('Cp1Field'));
	resetInput(document.getElementById('Cp2Field'));
	resetInput(document.getElementById('CsField'));

	document.getElementById('CsTopVal').innerHTML = ' ';
	document.getElementById('CsBottomVal').innerHTML = ' ';
	document.getElementById('RqTopVal').innerHTML = ' ';
	document.getElementById('RqBottomVal').innerHTML = ' ';

	document.getElementById('Cp2TopVal').innerHTML = ' ';
	document.getElementById('Cp2BottomVal').innerHTML = ' ';

	document.getElementById('Cp1M1Val').innerHTML = ' ';
	document.getElementById('BoostCANTTopVal').innerHTML = ' ';
	document.getElementById('BoostRANTVal').innerHTML = ' ';
	document.getElementById('BoostLANTVal').innerHTML = ' ';

	// Clean variables
	cleanVariables();
	// Fill errors
	errorStr = '\n';
	setInput(document.getElementById('errorLogID'), '');
};

/*******************************************************************************
 * Function to get the values of the fields for the NTAG boost
 ******************************************************************************/
function getTuningValuesNtagBoost() {
	lengthFieldValue = parseFloat(getInputValue(document.getElementById('lengthField')));
	widthFieldValue = parseFloat(getInputValue(document.getElementById('widthField')));
	// trackWidthFieldValue = parseFloat(getInputValue(document.getElementById("trackWidthField")));
	// gapTracksFieldValue = parseFloat(getInputValue(document.getElementById("gapTracksField")));
	additionalOverlapFieldValue = parseFloat(getInputValue(document.getElementById('additionalOverlapField')));
	// trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById("trackThicknessField")));
	numberOfTurnsFieldValue = parseFloat(getInputValue(document.getElementById('numberOfTurnsField')));
	turnExponentFieldValue = parseFloat(getInputValue(document.getElementById('turnExponentField')));
	pcbThicknessFieldValue = parseFloat(getInputValue(document.getElementById('pcbThicknessField')));
	epsilonRFieldValue = parseFloat(getInputValue(document.getElementById('epsilonRField')));

	if (material == 'AirCoilOpt') {
		checkAirCoil();
	} else {
		trackWidthFieldValue = parseFloat(getInputValue(document.getElementById('trackWidthField')));
		gapTracksFieldValue = parseFloat(getInputValue(document.getElementById('gapTracksField')));
		trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById('trackThicknessField')));
	}

	targetQFactorBoost = parseFloat(getInputValue(document.getElementById('QfactorField')));
	targetImpedanceBoost = parseFloat(getInputValue(document.getElementById('targetImpedanceField')));
	receivResonanceFreq = parseFloat(getInputValue(document.getElementById('receiverResFreqField')));
	minHSupport = parseFloat(getInputValue(document.getElementById('MinHFieldField')));
	maxHSupport = parseFloat(getInputValue(document.getElementById('MaxHFieldField')));
	rxDivRadio = parseFloat(getInputValue(document.getElementById('RxDivisionRadioField')));
}

/*******************************************************************************
 * Function to calculate the NTAG Boost
 ******************************************************************************/

function NtagBoostCalcSynthesis() {
	// Clean variables
	cleanVariables();
	// Get the values
	getSynthValues();
	// Calculations
	equivalentDiameter = 2 * Math.sqrt((trackWidthFieldValue * trackThicknessFieldValue) / Math.PI);
	avrgLenghtA =
		1000 *
		Math.sqrt(
			((lengthFieldValue * lengthFieldValue) / 1000000 +
				(lengthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000) *
					(lengthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000)) /
				2,
		);
	avrgLenghtB =
		1000 *
		Math.sqrt(
			((widthFieldValue * widthFieldValue) / 1000000 +
				(widthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000) *
					(widthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000)) /
				2,
		);
	overlapAreaCrossing = (trackWidthFieldValue / 1000) * (trackWidthFieldValue / 1000) * numberOfTurnsFieldValue;
	micro0 = (4 * Math.PI) / 10000000;
	e0 = 8.854187817 / 1000000000000;
	LNAValue = Math.log(
		(2 * avrgLenghtA * avrgLenghtB) /
			1000000 /
			((equivalentDiameter / 1000000) *
				(avrgLenghtA / 1000 + Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + avrgLenghtB * (avrgLenghtB / 1000000)))),
	);
	LNBValue = Math.log(
		(2 * avrgLenghtA * avrgLenghtB) /
			1000000 /
			((equivalentDiameter / 1000000) *
				(avrgLenghtB / 1000 + Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + avrgLenghtB * (avrgLenghtB / 1000000)))),
	);
	M1 =
		(micro0 / (2 * Math.PI)) *
		((avrgLenghtA / 1000) * LNAValue -
			2 * (avrgLenghtB / 1000) +
			Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + (avrgLenghtB * avrgLenghtB) / 1000000));
	M2 =
		(micro0 / (2 * Math.PI)) *
		((avrgLenghtB / 1000) * LNBValue -
			2 * (avrgLenghtA / 1000) +
			Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + (avrgLenghtB * avrgLenghtB) / 1000000));
	L1 = (micro0 * avrgLenghtA) / 1000 / 16 / Math.PI;
	L2 = (micro0 * avrgLenghtB) / 1000 / 16 / Math.PI;
	RDC =
		((1.72 / 100) *
			(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
				2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000))) /
		((trackThicknessFieldValue / 1000) * (trackWidthFieldValue / 1000));
	RAC = RDC / (((18 / 1000000) * 4) / (equivalentDiameter / 1000000));
	CBridge = (e0 * epsilonRFieldValue * (additionalOverlapFieldValue + overlapAreaCrossing)) / 1000000 / (pcbThicknessFieldValue / 1000);
	interTurnCapCTurn =
		((((2 * (numberOfTurnsFieldValue - 1) * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
			2 * (numberOfTurnsFieldValue - 2) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000)) *
			trackThicknessFieldValue) /
			1000000 /
			(gapTracksFieldValue / 1000000)) *
			epsilonRFieldValue *
			e0) /
		numberOfTurnsFieldValue;

	inductanceLant = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, turnExponentFieldValue);
	inductanceLantMin = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, minLantVal);
	inductanceLantMax = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, maxLantVal);

	inductanceLantScaled = (inductanceLant * 1000000).toFixed(3);
	inductanceLantMinScaled = (inductanceLantMin * 1000000).toFixed(3);
	inductanceLantMaxScaled = (inductanceLantMax * 1000000).toFixed(3);
	inductanceLantRound = inductanceLantScaled * 1000;
	inductanceLantMinRound = inductanceLantMinScaled * 1000;
	inductanceLantMaxRound = inductanceLantMaxScaled * 1000;

	electricalLenghtCel =
		(2 *
			(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
				2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000)) *
			(2 *
				(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
					2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000))) *
			micro0 *
			e0 *
			epsilonRFieldValue) /
		(4 * inductanceLant * Math.PI * Math.PI);

	lant = inductanceLant;

	cant0 = CBridge + interTurnCapCTurn + electricalLenghtCel;
	cant = (cant0 * 1000000000000).toFixed(1);
	rant = RAC.toFixed(2);
	fres0 = 1 / (2 * Math.PI * Math.sqrt(inductanceLant * cant0));
	fres = Math.round(fres0 / 1000000);

	// console.log("Lenght:  " + lengthFieldValue);
	// console.log("Width:  " + widthFieldValue);
	// console.log("Track width:" + trackWidthFieldValue);
	// console.log("Gap: " + gapTracksFieldValue);
	// console.log("Additional Overlap : " + additionalOverlapFieldValue);
	// console.log("Track Thickness: " + trackThicknessFieldValue);
	// console.log("Number of turns: " + numberOfTurnsFieldValue);
	// console.log("Turn exp: " + turnExponentFieldValue);
	// console.log("PCB thickness: " + pcbThicknessFieldValue);
	// console.log("er: " + epsilonRFieldValue);

	// console.log("equi diameter: " + equivalentDiameter);
	// console.log("avrg lenght a: " + avrgLenghtA);
	// console.log("avrg width b :  " + avrgLenghtB);
	// console.log("overlap area crossing: " + overlapAreaCrossing);
	// console.log("u0: " + micro0);
	// console.log("e0: " + e0);
	// console.log("lna: " + LNAValue);
	// console.log("lnb: " + LNBValue);
	// console.log("M1: " + M1);
	// console.log("M2:" + M2);
	// console.log("L1:" + L1);
	// console.log("L2: " + L2);
	// console.log("RDC: " + RDC);
	// console.log("RAC: " + RAC);
	// console.log("Cbridge: " + CBridge);
	// console.log("Cturn: " + interTurnCapCTurn);
	// console.log("cel: " + electricalLenghtCel);
	// //console.log("inductance: " + inductanceLant);

	// console.log("Lant: " + inductanceLant);
	// console.log("Lantmin: " + inductanceLantMin);
	// console.log("Lantmax: " + inductanceLantMax);
	// console.log("Lantscale: " + inductanceLantScaled);
	// console.log("Lantscalemin: " + inductanceLantMinScaled);
	// console.log("Lantscalemax: " + inductanceLantMaxScaled);
	// console.log("Lantscaleround: " + inductanceLantRound);
	// console.log("LantscaleminRound: " + inductanceLantMinRound);
	// console.log("LantscalemaxRound: " + inductanceLantMaxRound);

	// console.log("cant0: " + cant0);
	// console.log("cant: " + cant);
	// console.log("rant: " + rant);
	// console.log("fres0: " + fres0);
	// console.log("fres: " + fres);

	// Fill values
	SynthesisFillValues();
}

/*******************************************************************************
 * Function to fill the values of the  NTAG Boost antenna calculation
 ******************************************************************************/

function NtagBoostTuningFillValues() {
	// Set values
	setInput(document.getElementById('lantField'), inductanceLantRound);
	setInput(document.getElementById('cantField'), cant);
	setInput(document.getElementById('rantField'), rant);
	setInput(document.getElementById('selfResField'), fres);

	setInput(document.getElementById('minField'), inductanceLantMinRound);
	setInput(document.getElementById('maxField'), inductanceLantMaxRound);

	setInput(document.getElementById('RqField'), RqBoost.toFixed(1));
	setInput(document.getElementById('Cp1Field'), Cp1Boost.toFixed(1));
	setInput(document.getElementById('Cp2Field'), Cp2Boost.toFixed(1));
	setInput(document.getElementById('CsField'), CsBoost.toFixed(1));
	// Fill image
	document.getElementById('CsTopVal').innerHTML = CsBoost.toFixed(1) + ' pf';
	document.getElementById('CsBottomVal').innerHTML = CsBoost.toFixed(1) + ' pF';
	document.getElementById('RqTopVal').innerHTML = RqBoost.toFixed(1) + ' &ohm;';
	document.getElementById('RqBottomVal').innerHTML = RqBoost.toFixed(1) + ' &ohm;';

	document.getElementById('Cp2TopVal').innerHTML = Cp2Boost.toFixed(1) + ' pF';
	document.getElementById('Cp2BottomVal').innerHTML = Cp2Boost.toFixed(1) + ' pF';

	document.getElementById('Cp1M1Val').innerHTML = Cp1Boost.toFixed(1) + ' pF';
	document.getElementById('BoostCANTTopVal').innerHTML = cant + ' pF';
	document.getElementById('BoostRANTVal').innerHTML = rant + ' &ohm;';
	document.getElementById('BoostLANTVal').innerHTML = inductanceLantRound + ' nH';
}

/*******************************************************************************
 * Function to fill the values of the  NTAG Boost antenna calculation
 ******************************************************************************/

function TuningNtagBoost() {
	cleanVariables();
	getTuningValuesNtagBoost();
	NtagBoostCalcSynthesis();

	/* Calculations */
	inductanceBoost = inductanceLantRound;
	resistanceBoost = RAC;
	capatitanceBoost = cant0 * 1000000000000;
	antennaWidthBoost = widthFieldValue;
	antennaLenghtBoost = lengthFieldValue;
	noturnsBoost = numberOfTurnsFieldValue;

	omegaBoost = omega;
	antennaQFactorBoost = (omegaBoost * inductanceBoost * 0.000000001) / resistanceBoost;
	peakIndAntennaVminBoost =
		4 * Math.PI * 0.0000001 * noturnsBoost * antennaWidthBoost * antennaLenghtBoost * 0.000001 * minHSupport * omegaBoost * 1000 * 1.4142;
	peakIndAntennaVmaxBoost =
		4 * Math.PI * 0.0000001 * noturnsBoost * antennaWidthBoost * antennaLenghtBoost * 0.000001 * maxHSupport * omegaBoost * 1000 * 1.4142;
	totalParallelcapBoost = (1 / (Math.pow(2 * Math.PI * receivResonanceFreq * 1000000, 2) * inductanceBoost * 0.000000001)) * 1000000000000;
	dampResRqBoost = (omegaBoost * inductanceBoost * 0.000000001) / targetQFactorBoost - resistanceBoost;
	RqBoost = dampResRqBoost / 2;
	zaiBoost = omegaBoost * inductanceBoost * 0.000000001;
	zarBoost = resistanceBoost;
	zcaBoost = 1 / (omegaBoost * capatitanceBoost * 0.000000000001);
	rprBoost = (parasiticResBoost * dischargeResRx) / (parseFloat(parasiticResBoost) + parseFloat(dischargeResRx));
	rprBoostTX = (parasiticResTxBoost * dischargeResTx) / (parseFloat(parasiticResTxBoost) + parseFloat(dischargeResTx));
	raBoost = (zarBoost * Math.pow(zcaBoost, 2)) / (Math.pow(zarBoost, 2) + Math.pow(zaiBoost - zcaBoost, 2)) + dampResRqBoost;
	xaBoost = -(
		(Math.pow(zarBoost, 2) * zcaBoost + zaiBoost * zcaBoost * (zaiBoost - zcaBoost)) /
		(Math.pow(zarBoost, 2) + Math.pow(zaiBoost - zcaBoost, 2))
	);
	x2helperVal = 1 / (omegaBoost * totalParallelcapBoost * 0.000000000001);
	rpaBoost = Math.pow(omegaBoost * inductanceBoost * 0.000000001, 2) / (zarBoost + dampResRqBoost);
	xp1Boost = rxDivRadio * x2helperVal;
	xp2Boost = x2helperVal - xp1Boost;
	zarBoost2 = raBoost;
	zaiBoost2 = xaBoost - xp2Boost / 2;
	Cp1Boost = (1 / (omegaBoost * xp1Boost)) * 1000000000000;
	Cp2Boost = (1 / (omegaBoost * xp2Boost)) * 1000000000000 * 2;
	cptot = Cp1Boost + parasiticCapBoost;
	zprBoost = rprBoostTX / (1 + Math.pow(omegaBoost * cptot * 0.000000000001 * rprBoostTX, 2));
	zpiBoost =
		-((omegaBoost * cptot * 0.000000000001 * Math.pow(rprBoostTX, 2)) / (1 + Math.pow(omegaBoost * cptot * 0.000000000001 * rprBoostTX, 2))) -
		xp2Boost / 2;
	zrsBoost =
		((zprBoost + zarBoost2) * (zprBoost * zarBoost2 - zpiBoost * zaiBoost2) +
			(zpiBoost + zaiBoost2) * (zprBoost * zaiBoost2 + zpiBoost * zarBoost2)) /
		(Math.pow(zprBoost + zarBoost2, 2) + Math.pow(zpiBoost + zaiBoost2, 2));
	zisBoost = -(
		((zprBoost + zarBoost2) * (zprBoost * zaiBoost2 + zpiBoost * zarBoost2) -
			(zpiBoost + zaiBoost2) * (zprBoost * zarBoost2 + zpiBoost * zaiBoost2)) /
		(Math.pow(zprBoost + zarBoost2, 2) + Math.pow(zpiBoost + zaiBoost2, 2))
	);
	xprBoost = (1 / (omegaBoost * (Cp1Boost + parasiticCapBoost))) * 1000000000000;
	CsBoost = Math.abs((1 / (omegaBoost * zisBoost * 10)) * 1000000000000 * 10);
	r1Boost = raBoost;
	x1Boost = xaBoost - xp2Boost;
	r2Boost = rprBoost / (1 + Math.pow(omegaBoost * rprBoost * (cptot * 0.000000000001), 2));
	x2Boost = -(omegaBoost * cptot * 0.000000000001 * Math.pow(rprBoost, 2)) / (1 + Math.pow(omegaBoost * cptot * 0.000000000001 * rprBoost, 2));
	volRealBoost =
		(r2Boost * (r1Boost + r2Boost) + x2Boost * (x1Boost + x2Boost)) / (Math.pow(r1Boost + r2Boost, 2) + Math.pow(x1Boost + x2Boost, 2));
	volImgBoost = (x2Boost * (r1Boost + r2Boost) - r2Boost * (x1Boost + x2Boost)) / (Math.pow(r1Boost + r2Boost, 2) + Math.pow(x1Boost + x2Boost, 2));
	achivImpedanceBoost = zrsBoost;
	laLbRxVolminBoost = Math.sqrt(Math.pow(volRealBoost, 2) + Math.pow(volImgBoost, 2)) * peakIndAntennaVminBoost;
	laLbRxVolmaxBoost = Math.sqrt(Math.pow(volRealBoost, 2) + Math.pow(volImgBoost, 2)) * peakIndAntennaVmaxBoost;

	// Fill values
	NtagBoostTuningFillValues();

	// console.log("inductanceBoost " , inductanceBoost);
	// console.log("resistanceBoost " , resistanceBoost);
	// console.log("capatitanceBoost " , capatitanceBoost);
	// console.log("antennaWidthBoost " , antennaWidthBoost);
	// console.log("antennaLenghtBoost " , antennaLenghtBoost);
	// console.log("noturnsBoost " , noturnsBoost);
	// console.log("targetQFactorBoost " , targetQFactorBoost);
	// console.log("targetImpedanceBoost " , targetImpedanceBoost);
	// console.log("receivResonanceFreq " , receivResonanceFreq);
	// console.log("minHSupport " , minHSupport);
	// console.log("maxHSupport " , maxHSupport);
	// console.log("rxDivRadio " , rxDivRadio);
	// console.log("dischargeResTx " , dischargeResTx);
	// console.log("dischargeResRx " , dischargeResRx);
	// console.log("omegaBoost " , omegaBoost);
	// console.log("antennaQFactorBoost " , antennaQFactorBoost);
	// console.log("hminTargetBoost " , hminTargetBoost);
	// console.log("peakIndAntennaVminBoost " , peakIndAntennaVminBoost);
	// console.log("hmaxTargetBoost " , hmaxTargetBoost);
	// console.log("peakIndAntennaVmaxBoost " , peakIndAntennaVmaxBoost);
	// console.log("totalParallelcapBoost " , totalParallelcapBoost);
	// console.log("parasiticCapBoost " , parasiticCapBoost);
	// console.log("parasiticResTxBoost " , parasiticResTxBoost);
	// console.log("parasiticResBoost " , parasiticResBoost);
	// console.log("dampResRqBoost " , dampResRqBoost);
	// console.log("RqBoost " , RqBoost);
	// console.log("zaiBoost " , zaiBoost);
	// console.log("zarBoost " , zarBoost);
	// console.log("zcaBoost " , zcaBoost);
	// console.log("rprBoost " , rprBoost);
	// console.log("rprBoostTX " , rprBoostTX);
	// console.log("raBoost " , raBoost);
	// console.log("xaBoost " , xaBoost);
	// console.log("x2helperVal " , x2helperVal);
	// console.log("rpaBoost " , rpaBoost);
	// console.log("xp1Boost " , xp1Boost);
	// console.log("xp2Boost " , xp2Boost);
	// console.log("zarBoost2 " , zarBoost2);
	// console.log("zaiBoost2 " , zaiBoost2);
	// console.log("Cp1Boost " , Cp1Boost);
	// console.log("Cp2Boost " , Cp2Boost);
	// console.log("cptot " , cptot);
	// console.log("zprBoost " , zprBoost);
	// console.log("zpiBoost " , zpiBoost);
	// console.log("zrsBoost " , zrsBoost);
	// console.log("zisBoost " , zisBoost);
	// console.log("xprBoost " , xprBoost);
	// console.log("CsBoost " , CsBoost);
	// console.log("r1Boost " , r1Boost);
	// console.log("x1Boost " , x1Boost);
	// console.log("r2Boost " , r2Boost);
	// console.log("x2Boost " , x2Boost);
	// console.log("volRealBoost " , volRealBoost);
	// console.log("volImgBoost " , volImgBoost);
	// console.log("achivImpedanceBoost " , achivImpedanceBoost);
	// console.log("laLbRxVolminBoost " , laLbRxVolminBoost);
	// console.log("laLbRxVolmaxBoost " , laLbRxVolmaxBoost);
	// console.log("You reach this point!!!!!!!!  " );
}

/*******************************************************************************
 *******************************     TAGS     **********************************
 ******************************************************************************/

/*******************************************************************************
 * Reset of the fileds on the tags
 ******************************************************************************/

const resetTags = () => {
	// Clean fields
	resetInput(document.getElementById('lengthField'));
	resetInput(document.getElementById('widthField'));

	resetInput(document.getElementById('gapTracksField'));
	resetInput(document.getElementById('additionalOverlapField'));
	resetInput(document.getElementById('trackThicknessField'));
	resetInput(document.getElementById('numberOfTurnsField'));
	resetInput(document.getElementById('turnExponentField'));
	resetInput(document.getElementById('pcbThicknessField'));
	resetInput(document.getElementById('epsilonRField'));

	if (material == 'AirCoilOpt') {
		setInput(document.getElementById('AWGID'), 'SelectOpt');
	} else {
		resetInput(document.getElementById('trackWidthField'));
	}

	resetInput(document.getElementById('lantField'));
	resetInput(document.getElementById('cantField'));
	resetInput(document.getElementById('rantField'));
	resetInput(document.getElementById('selfResField'));

	resetInput(document.getElementById('minField'));
	resetInput(document.getElementById('maxField'));

	resetInput(document.getElementById('CtagField'));
	resetInput(document.getElementById('LneededField'));

	// Clean image Img1

	document.getElementById('ICCapmValImg1').innerHTML = '';
	document.getElementById('MathCapmValImg1').innerHTML = '';
	document.getElementById('TagsCANTTopValImg1').innerHTML = '';
	document.getElementById('TagsRANTValImg1').innerHTML = '';
	document.getElementById('TagsLANTValImg1').innerHTML = '';

	// Fill image
	document.getElementById('ICCapmValImg2').innerHTML = '';
	document.getElementById('TagsCANTTopValImg2').innerHTML = '';
	document.getElementById('TagsRANTValImg2').innerHTML = '';
	document.getElementById('TagsLANTValImg2').innerHTML = '';

	// Clean variables
	cleanVariables();
	// Fill errors
	errorStr = '\n';
	setInput(document.getElementById('errorLogID'), '');
};

/*******************************************************************************
 * Function to get values of the antenna  for the tags
 ******************************************************************************/

function getSynthValuesTag() {
	// Parse values to float
	lengthFieldValue = parseFloat(getInputValue(document.getElementById('lengthField')));
	widthFieldValue = parseFloat(getInputValue(document.getElementById('widthField')));

	additionalOverlapFieldValue = parseFloat(getInputValue(document.getElementById('additionalOverlapField')));

	numberOfTurnsFieldValue = parseFloat(getInputValue(document.getElementById('numberOfTurnsField')));
	turnExponentFieldValue = parseFloat(getInputValue(document.getElementById('turnExponentField')));
	pcbThicknessFieldValue = parseFloat(getInputValue(document.getElementById('pcbThicknessField')));
	epsilonRFieldValue = parseFloat(getInputValue(document.getElementById('epsilonRField')));

	if (material == 'AirCoilOpt') {
		checkAirCoil();
	} else {
		trackWidthFieldValue = parseFloat(getInputValue(document.getElementById('trackWidthField')));
		gapTracksFieldValue = parseFloat(getInputValue(document.getElementById('gapTracksField')));
		trackThicknessFieldValue = parseFloat(getInputValue(document.getElementById('trackThicknessField')));
	}

	// console.log("trackWidthFieldValue:  " + trackWidthFieldValue);
	// console.log("gapTracksFieldValue:  " + gapTracksFieldValue);
	// console.log("trackThicknessFieldValue:  " + trackThicknessFieldValue);
	// console.log("pcbThicknessFieldValue:  " + pcbThicknessFieldValue);
	// console.log("epsilonRFieldValue:  " + epsilonRFieldValue);
}

/*******************************************************************************
 * Function to calculate the capacitor
 ******************************************************************************/
function TuningTag() {
	// Get values
	getSynthValuesTag();
	// Calculations
	equivalentDiameter = 2 * Math.sqrt((trackWidthFieldValue * trackThicknessFieldValue) / Math.PI);
	avrgLenghtA =
		1000 *
		Math.sqrt(
			((lengthFieldValue * lengthFieldValue) / 1000000 +
				(lengthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000) *
					(lengthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000)) /
				2,
		);
	avrgLenghtB =
		1000 *
		Math.sqrt(
			((widthFieldValue * widthFieldValue) / 1000000 +
				(widthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000) *
					(widthFieldValue / 1000 - (2 * numberOfTurnsFieldValue * (gapTracksFieldValue + trackWidthFieldValue)) / 1000000)) /
				2,
		);
	overlapAreaCrossing = (trackWidthFieldValue / 1000) * (trackWidthFieldValue / 1000) * numberOfTurnsFieldValue;
	micro0 = (4 * Math.PI) / 10000000;
	e0 = 8.854187817 / 1000000000000;
	LNAValue = Math.log(
		(2 * avrgLenghtA * avrgLenghtB) /
			1000000 /
			((equivalentDiameter / 1000000) *
				(avrgLenghtA / 1000 + Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + avrgLenghtB * (avrgLenghtB / 1000000)))),
	);
	LNBValue = Math.log(
		(2 * avrgLenghtA * avrgLenghtB) /
			1000000 /
			((equivalentDiameter / 1000000) *
				(avrgLenghtB / 1000 + Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + avrgLenghtB * (avrgLenghtB / 1000000)))),
	);
	M1 =
		(micro0 / (2 * Math.PI)) *
		((avrgLenghtA / 1000) * LNAValue -
			2 * (avrgLenghtB / 1000) +
			Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + (avrgLenghtB * avrgLenghtB) / 1000000));
	M2 =
		(micro0 / (2 * Math.PI)) *
		((avrgLenghtB / 1000) * LNBValue -
			2 * (avrgLenghtA / 1000) +
			Math.sqrt((avrgLenghtA * avrgLenghtA) / 1000000 + (avrgLenghtB * avrgLenghtB) / 1000000));
	L1 = (micro0 * avrgLenghtA) / 1000 / 16 / Math.PI;
	L2 = (micro0 * avrgLenghtB) / 1000 / 16 / Math.PI;
	RDC =
		((1.72 / 100) *
			(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
				2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000))) /
		((trackThicknessFieldValue / 1000) * (trackWidthFieldValue / 1000));
	RAC = RDC / (((18 / 1000000) * 4) / (equivalentDiameter / 1000000));
	CBridge = (e0 * epsilonRFieldValue * (additionalOverlapFieldValue + overlapAreaCrossing)) / 1000000 / (pcbThicknessFieldValue / 1000);
	interTurnCapCTurn =
		((((2 * (numberOfTurnsFieldValue - 1) * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
			2 * (numberOfTurnsFieldValue - 2) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000)) *
			trackThicknessFieldValue) /
			1000000 /
			(gapTracksFieldValue / 1000000)) *
			epsilonRFieldValue *
			e0) /
		numberOfTurnsFieldValue;

	inductanceLant = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, turnExponentFieldValue);
	inductanceLantMin = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, minLantVal);
	inductanceLantMax = (2 * M1 + 2 * M2 + 2 * L1 + 2 * L2) * Math.pow(numberOfTurnsFieldValue, maxLantVal);

	inductanceLantScaled = (inductanceLant * 1000000).toFixed(3);
	inductanceLantMinScaled = (inductanceLantMin * 1000000).toFixed(3);
	inductanceLantMaxScaled = (inductanceLantMax * 1000000).toFixed(3);
	inductanceLantRound = inductanceLantScaled * 1000;
	inductanceLantMinRound = inductanceLantMinScaled * 1000;
	inductanceLantMaxRound = inductanceLantMaxScaled * 1000;

	electricalLenghtCel =
		(2 *
			(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
				2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000)) *
			(2 *
				(2 * numberOfTurnsFieldValue * (lengthFieldValue / 1000 + widthFieldValue / 1000) -
					2 * (numberOfTurnsFieldValue - 1) * (trackWidthFieldValue / 1000000 + gapTracksFieldValue / 1000000))) *
			micro0 *
			e0 *
			epsilonRFieldValue) /
		(4 * inductanceLant * Math.PI * Math.PI);

	lant = inductanceLant;

	cant0 = CBridge + interTurnCapCTurn + electricalLenghtCel;
	cant = (cant0 * 1000000000000).toFixed(1);
	rant = RAC.toFixed(2);
	fres0 = 1 / (2 * Math.PI * Math.sqrt(inductanceLant * cant0));
	fres = Math.round(fres0 / 1000000);

	needCTag = 1 / (Math.pow(omegaTag, 2) * inductanceLantRound * 0.000000001);
	CantTag = cant * 0.000000000001;
	auxCapTag = needCTag - CantTag - icCapacitancetag;

	capTag = auxCapTag * 1000000000000;

	LTag = 1 / (icCapacitancetag * Math.pow(omegaTag + extrapFCantpF, 2));
	InductanceNeededNoMatchCap = Math.round(LTag * 1000000000);

	// console.log("Lenght:  " + lengthFieldValue);
	// console.log("Width:  " + widthFieldValue);
	// console.log("Track width:" + trackWidthFieldValue);
	// console.log("Gap: " + gapTracksFieldValue);
	// console.log("Additional Overlap : " + additionalOverlapFieldValue);
	// console.log("Track Thickness: " + trackThicknessFieldValue);
	// console.log("Number of turns: " + numberOfTurnsFieldValue);
	// console.log("Turn exp: " + turnExponentFieldValue);
	// console.log("PCB thickness: " + pcbThicknessFieldValue);
	// console.log("er: " + epsilonRFieldValue);

	// console.log("equi diameter: " + equivalentDiameter);
	// console.log("avrg lenght a: " + avrgLenghtA);
	// console.log("avrg width b :  " + avrgLenghtB);
	// console.log("overlap area crossing: " + overlapAreaCrossing);
	// console.log("u0: " + micro0);
	// console.log("e0: " + e0);
	// console.log("lna: " + LNAValue);
	// console.log("lnb: " + LNBValue);
	// console.log("M1: " + M1);
	// console.log("M2:" + M2);
	// console.log("L1:" + L1);
	// console.log("L2: " + L2);
	// console.log("RDC: " + RDC);
	// console.log("RAC: " + RAC);
	// console.log("Cbridge: " + CBridge);
	// console.log("Cturn: " + interTurnCapCTurn);
	// console.log("cel: " + electricalLenghtCel);
	// //console.log("inductance: " + inductanceLant);

	// console.log("Lant: " + inductanceLant);
	// console.log("Lantmin: " + inductanceLantMin);
	// console.log("Lantmax: " + inductanceLantMax);
	// console.log("Lantscale: " + inductanceLantScaled);
	// console.log("Lantscalemin: " + inductanceLantMinScaled);
	// console.log("Lantscalemax: " + inductanceLantMaxScaled);
	// console.log("Lantscaleround: " + inductanceLantRound);
	// console.log("LantscaleminRound: " + inductanceLantMinRound);
	// console.log("LantscalemaxRound: " + inductanceLantMaxRound);

	// console.log("cant0: " + cant0);
	// console.log("cant: " + cant);
	// console.log("rant: " + rant);
	// console.log("fres0: " + fres0);
	// console.log("fres: " + fres);

	// console.log("lant:  " + inductanceLantRound);
	// console.log("cant0:  " + cant0);
	// console.log("cant:  " + cant);
	// console.log("rant:  " + rant);
	// console.log("omegaTag:  " + omegaTag);
	// console.log("needCTag:  " + needCTag);
	// console.log("CantTag:  " + CantTag);
	// console.log("auxCapTag:  " + auxCapTag);
	// console.log("auxCapTag:  " + auxCapTag);
	// console.log("icCapacitancetag:  " + icCapacitancetag);
	// console.log("LTag:  " + LTag);
	// console.log("InductanceNeededNoMatchCap:  " + InductanceNeededNoMatchCap);

	// Fill values
	TagTuningFillValues();
}

/*******************************************************************************
 * Function to calculate the capacitor
 ******************************************************************************/
function TagTuningFillValues() {
	// Fill values
	setInput(document.getElementById('lantField'), inductanceLantRound);
	setInput(document.getElementById('cantField'), cant);
	setInput(document.getElementById('rantField'), rant);
	setInput(document.getElementById('selfResField'), fres);
	setInput(document.getElementById('minField'), inductanceLantMinRound);
	setInput(document.getElementById('maxField'), inductanceLantMaxRound);

	setInput(document.getElementById('LneededField'), InductanceNeededNoMatchCap);

	let capICPrint = 0;
	capICPrint = icCapacitancetag * 1000000000000;
	console.log('capICPrint:  ' + capICPrint);

	if (capTag.toFixed(1) <= 0) {
		setInput(document.getElementById('CtagField'), 'NA');
		document.getElementById('ICCapmValImg1').innerHTML = '';
		document.getElementById('MathCapmValImg1').innerHTML = '';
		document.getElementById('TagsCANTTopValImg1').innerHTML = '';
		document.getElementById('TagsRANTValImg1').innerHTML = '';
		document.getElementById('TagsLANTValImg1').innerHTML = '';
	} else {
		setInput(document.getElementById('CtagField'), capTag.toFixed(1));

		document.getElementById('ICCapmValImg1').innerHTML = capICPrint + ' pF';
		document.getElementById('MathCapmValImg1').innerHTML = capTag.toFixed(1) + ' pF';
		document.getElementById('TagsCANTTopValImg1').innerHTML = cant + ' pF';
		document.getElementById('TagsRANTValImg1').innerHTML = rant + ' &ohm;';
		document.getElementById('TagsLANTValImg1').innerHTML = inductanceLantRound + ' nH';
	}

	// Fill image
	document.getElementById('ICCapmValImg2').innerHTML = capICPrint + ' pF';
	document.getElementById('TagsCANTTopValImg2').innerHTML = cant + ' pF';
	document.getElementById('TagsRANTValImg2').innerHTML = rant + ' &ohm;';
	document.getElementById('TagsLANTValImg2').innerHTML = inductanceLantRound + ' nH';
}

function validateSelection() {
	material = document.getElementById('dielectricTypeID').value;
	let readerTagSelec = document.getElementById('icTypeID').value;
	let readerSelec = document.getElementById('readerTypeID').value;
	let tagSelec = document.getElementById('tagTypeID').value;

	// console.log("mainPageRestored:  ", mainPageRestored);
	if (mainPageRestored != null) {
		if (persitent == true) {
			// console.log("Entered: 2 ");

			if (material == 'AirCoilOpt') {
				if (readerTagSelec == 'readerTOpt') {
					selectionReaderConfigAir();
				} else if (readerTagSelec == 'tagTOpt' && tagSelec == 'ntag5BoostOpt') {
					selectionTagBoostConfigAir();
				} else {
					selectionTagsConfigAir();
				}
				setInput(document.getElementById('AWGID'), '35_5Opt');
				checkAirCoil();
			} else {
				if (readerTagSelec == 'readerTOpt') {
					selectionReaderConfig();
				} else if (readerTagSelec == 'tagTOpt' && tagSelec == 'ntag5BoostOpt') {
					selectionTagBoostConfig();
				} else {
					selectionTagsConfig();
				}
			}
		}
	}
}

validateSelection();

// Apply the default reader/tag mode when these pages are opened without
// persisted navigation state from the NXP hub.
ReaderTagSelection();
