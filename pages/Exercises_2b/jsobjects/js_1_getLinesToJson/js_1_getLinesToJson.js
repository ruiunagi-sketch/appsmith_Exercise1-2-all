export default {

	async getLines () {

		await imsapi_1_GetLine.run();
		if (imsapi_1_GetLine.data.return_value) {
			showAlert('imsapi_1_GetLine error', 'error');
		}
		let LINES = [];
		for (let i = 0; i < imsapi_1_GetLine.data.result.machineAssetStructureValues.length/ 2; i++) {
			LINES.push({
				"label" : imsapi_1_GetLine.data.result.machineAssetStructureValues[i * 2 +1 ], // Line Description
				"value" : imsapi_1_GetLine.data.result.machineAssetStructureValues[i * 2 ] // Line 
			});
		}

		// Remove duplicates
		let uniqueLines = Array.from(new Set(LINES.map(line => JSON.stringify(line)))).map(item => JSON.parse(item));

		uniqueLines = this.removeValueDuplicates(uniqueLines);
	
	storeValue("LINES", uniqueLines);
	return uniqueLines;	
},
removeValueDuplicates(objectArray){
var lookup = {};
var items = objectArray;
var result = [];
		for (var item, i = 0; item = items[i++];) {
 
		var value = item.value;

  	if (!(value in lookup)) {
    lookup[value] = 1;
    result.push(item);
 	 }
	
		}
	return result;
	}
	
	
}	