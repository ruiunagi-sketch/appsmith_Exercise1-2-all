export default {
	//@LGP
	async getLines () {
		//await imsapi_1_GetLine.run((data) => {this.success(data);}, (err) => {showAlert(JSON.stringify(err), 'error');console.log(err); this.fail();})
		await imsapi_1_GetLine.run().then(data => 
																			{if (data.result.return_value) {
																				showAlert('imsapi_1_GetLine error: '+ imsapi_1_GetLine.data.result.return_value, 'error');
																			}
																			 let LINES = [];
																			 const lineValues= data.result.machineAssetStructureValues;
																			 for (let i = 0; i < lineValues.length/ 2; i++) {
																				 if(lineValues.indexOf(lineValues[i * 2 ])==i*2) //first occurrence of unique value, avoid replicates, Label might be double due to TR and PM lines
																				 { 
																					 LINES.push({
																						 "label" : data.result.machineAssetStructureValues[i * 2 +1 ], // Line Description
																						 "value" : data.result.machineAssetStructureValues[i * 2 ] // Line 
																					 });
																				 }
																			 }
																			 storeValue("LINES", LINES);});
		return appsmith.store.LINES;	
	}																,
	success:async (apiData) => {
		await js_1_getLinesToJson.getLines();
		console.log("Main.jsLogin.success()");

		if (apiData.result.payload.result.return_value != 0) {

			console.log("Keine ausreichenden Rechte um diesen Client zu starten");
			return
		}




	} 


}	