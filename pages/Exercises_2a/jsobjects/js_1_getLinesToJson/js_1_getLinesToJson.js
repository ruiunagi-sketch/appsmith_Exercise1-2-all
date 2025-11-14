export default {
	//@LGP
	async getLines () {

		await imsapi_1_GetLine.run();
		//if (imsapi_1_GetLine.data.result.return_value) {			showAlert('imsapi_1_GetLine error', 'error');		}
		let LINES = [];
		for (let i = 0; i < imsapi_1_GetLine.data.result.machineAssetStructureValues.length/ 2; i++) {
			LINES.push({
				"label" : imsapi_1_GetLine.data.result.machineAssetStructureValues[i * 2 +1 ], // Line Description
				"value" : imsapi_1_GetLine.data.result.machineAssetStructureValues[i * 2 ] // Line 
			});
		}

		// Remove duplicates
		let uniqueLines = Array.from(new Set(LINES.map(line => JSON.stringify(line)))).map(item => JSON.parse(item));

		//uniqueLines = this.removeValueDuplicates(uniqueLines);

		storeValue("LINES", uniqueLines);
		return uniqueLines;	
	}											,
	success:async (apiData) => {
		await js_1_getLinesToJson.getLines();
		console.log("Main.jsLogin.success()");

		if (apiData.result.payload.result.return_value != 0) {

			console.log("Keine ausreichenden Rechte um diesen Client zu starten");
			return
		}
	} 

	,
	async getLines_2 () {

		await imsapi_1_GetLine.run();
		//if (imsapi_1_GetLine.data.result.return_value) {			showAlert('imsapi_1_GetLine error', 'error');		}
		let lines = [];
		let labels = [];
		let values = [];
				
		for (let i = 0; i < imsapi_1_GetLine.data.result.machineAssetStructureValues.length/ 2; i++) {
			 labels.push(imsapi_1_GetLine.data.result.machineAssetStructureValues[i * 2 +1 ]);// Line Description
				values.push(imsapi_1_GetLine.data.result.machineAssetStructureValues[i * 2 ]);
		}
		labels.map((label)=>({"label":label}))	
		values.map((value)=>({"value":value}))
//		labels.map((item,index)=>(return {item,values[index]}));
	lines= labels.map(function(label,index) {
											let value=values[index]
											return {label ,value }}
						);
		return lines;
		/*let object =imsapi_1_GetLine.data.result.machineAssetStructureValues;
		object =object.map(function(element,index){
			      if(index%2)return{"label":element}
			 			if((index+1)%2) return{"value":element}{}
																		}	);
																			return object;	
		*/
		

	}
	
	


}	