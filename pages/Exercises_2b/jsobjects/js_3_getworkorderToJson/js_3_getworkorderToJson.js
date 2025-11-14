export default {

workorderResultKeys: ["WORKORDER_NUMBER", "WORKORDER_DESC", "WORKORDER_START_DATE", "WORKORDER_STATE", "QUANTITY", "PROCESS_LAYER"],
//See description at bottom of the page	
async getWorkorder () {
	//Version 1
		
		// !== = "! = = "
//		!= = "! ="
	//await imsapi_3_trGetWorkOrder.run();
		
		/*
	if ( imsapi_3_trGetWorkOrder.data.result.return_value !== 0 && StationSelect.selectedOptionLabel!== "") {
		showAlert('No Workorders found', 'error');
		//showModal('Mdl_WorkordersMissing');
		}
*/
		
		let GETWORKORDER = [];
		for (let i = 0; i < imsapi_3_trGetWorkOrder.data.result.workorderResultValues.length/6; i++) {
			GETWORKORDER.push({
				"WORKORDER_NUMBER" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6], // WORKORDER_NUMBER
				"WORKORDER_DESC" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 1], // WORKORDER_DESC
				"WORKORDER_START_DATE" : imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 2], //  WORKORDER_START_DATE
				"WORKORDER_STATE" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 3], // WORKORDER_STATE
				"QUANTITY" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 4], // QUANTITY
				"PROCESS_LAYER" : imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 5] // PROCESS_LAYER
			})
		}
		storeValue("WORKORDER", GETWORKORDER);
		return GETWORKORDER;
	},

	//---------------------------Advanced Javascript Exercise:-------------------------------------------------
	
	//simplify the script above. I'll share with you later my own simplified version of the script. See below:
	
	
	async getWorkorder_LGP () {
		//Version 2 of getWorkorder
		//await imsapi_3_trGetWorkOrder.run();
	
		let WORKORDER = [];
		const keyLength = this.workorderResultKeys.length;
		const resultLength= imsapi_3_trGetWorkOrder.data.result.workorderResultValues.length;
		console.log("keyLength: "+ keyLength);
		console.log("resultLength: "+ resultLength);
		for (let i = 0; i < resultLength ; i+= keyLength ) {
				 let WO_object={};
			   for (let j = 0; j < keyLength && (i + j) < resultLength; j++) {
					 
						WO_object[this.workorderResultKeys[j]]= imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i+j]; // WORKORDER_NUMBER 
				 }
			WORKORDER.push( WO_object);
		}		
		storeValue("WORKORDER", WORKORDER);
		return WORKORDER;
	}
}

/*
 imsapi_3_trGetWorkOrder.
{
"sessionContext":{{imsapi_0_login.data.result.sessionContext}},
	"stationNumber": {{StationSelect.selectedOptionValue}},
	//stationNumber:"03110010",
	"workorderFilter": [
        {"key": "WORKORDER_STATE", "value": "F;S"},
        {"key": "WORKORDER_TYPE", "value": "F"}
       // ,{"key": "WORKSTEP_STATE", "value": "P;R;S;B"}
    ], 
    "workorderResultKeys": ["WORKORDER_NUMBER", "WORKORDER_DESC", "WORKORDER_START_DATE", "WORKORDER_STATE", "QUANTITY", "PROCESS_LAYER"]
}
 imsapi_3_trGetWorkOrder.data.result.workorderResultValues:
 
{
  "result": {
    "return_value": 0,
    "workorderResultValues": [
      "100225",
      "Power Supply 480 Watt",
      "1757602851378",
      "S",
      "10000",
      "0",
      "ERP.01-WO1",
      "Product WO1",
      "0",
      "F",
      "20",
      "2",
      "100223",
      "Power Supply 330 Watt",
      "1372591223708",
      "S",
      "10000",
      "0",
      "100227",
      "USB Memory Stick 20 GB",
      "0",
      "F",
      "10000",
      "2",
      "ERP.01-WO2",
      "Product WO2",
      "0",
      "F",
      "20",
      "2",
      ...
    ]
  }
}
	*/
	
