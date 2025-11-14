export default {
//TO DO
async getLines_LGP () {
		
	await imsapi_1_GetLine.run();
		if (imsapi_1_GetLine.data.return_value) {
		showAlert('imsapi_1_GetLine error', 'error');
		}
		//let LINES = [];
	const machineAssetStructureResultKeys=["LINE_NUMBER", "LINE_DESC"];
	//const machineAssetStructureResultKeys=['value','label'];
	const	resultValues =imsapi_1_GetLine.data.result.machineAssetStructureValues;
	
	let LINES=utils.createStructuredResults( resultValues ,machineAssetStructureResultKeys);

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