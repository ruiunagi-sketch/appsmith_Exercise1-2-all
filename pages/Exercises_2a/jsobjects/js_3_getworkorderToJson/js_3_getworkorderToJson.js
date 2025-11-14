export default {

	async getWorkorder () {
// !== = "! = = "
//		!= = "! ="
	await imsapi_3_trGetWorkOrder.run();
	if ( imsapi_3_trGetWorkOrder.data.result.return_value !== 0 && StationSelect.selectedOptionLabel!== "") {
		showAlert('No Workorders found', 'error');
		//showModal('Mdl_WorkordersMissing');
		}

		let GETWORKORDER = [];
		for (let i = 0; i < imsapi_3_trGetWorkOrder.data.result.workorderResultValues.length/6; i++) {
			GETWORKORDER.push({
				"WORKORDER_NUMBER" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6], // WORKORDER_NUMBER
				"WORKORDER_DESC" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 1], // WORKORDER_DESC
				"WORKORDER_START_DATE" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 2], //  WORKORDER_START_DATE
				"WORKORDER_STATE" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 3], // WORKORDER_STATE
				"QUANTITY" :  imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 4], // QUANTITY
				"PROCESS_LAYER" : imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i * 6 + 5] // PROCESS_LAYER
			})
		}
		storeValue("WORKORDER", GETWORKORDER);
		return GETWORKORDER;
	},
	workorderResultKeys: ["WORKORDER_NUMBER", "WORKORDER_DESC", "WORKORDER_START_DATE", "WORKORDER_STATE", "QUANTITY", "PROCESS_LAYER"],
	
		async getWorkorder_LGP () {
// !== = "! = = "
//		!= = "! ="
		await imsapi_3_trGetWorkOrder.run();
	
		let WORKORDER = [];
		const keyLength = this.workorderResultKeys.length;
		const resultLength= imsapi_3_trGetWorkOrder.data.result.workorderResultValues.length;
		console.log("keyLength: "+ keyLength);
		for (let i = 0; i < resultLength ; i+= keyLength ) {
				 let WO_object={};
			   for (let j = 0; j < this.workorderResultKeys.length && (i + j) < resultLength; j++) {
					 
						WO_object[this.workorderResultKeys[j]]= imsapi_3_trGetWorkOrder.data.result.workorderResultValues[i+j]; // WORKORDER_NUMBER 
				 }
			WORKORDER.push( WO_object);
		}		
		storeValue("WORKORDER", WORKORDER);
		return WORKORDER;
	},
	//work in progress
	async getWorkorder_LGP_2 () {
// !== = "! = = "
//		!= = "! ="
		await imsapi_3_trGetWorkOrder.run();
	
		let WORKORDER = [];
		WORKORDER= utils.createStructuredResults(imsapi_3_trGetWorkOrder.data.result.workorderResultValues,this.workorderResultKeys);		
		storeValue("WORKORDER", WORKORDER);
		return WORKORDER;
	},
	async getWorkorder_LGP_3 () {
// !== = "! = = "
//		!= = "! ="
		await imsapi_3_trGetWorkOrder.run();
	
		let WORKORDER = [];
		WORKORDER= utils.mapStructuredResults_LGP(imsapi_3_trGetWorkOrder.data.result.workorderResultValues,this.workorderResultKeys);		
		storeValue("WORKORDER", WORKORDER);
		return WORKORDER;
	}

}
