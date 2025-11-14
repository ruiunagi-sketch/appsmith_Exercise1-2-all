export default {

	async getStation () {

		await imsapi_2_GetStationsInLine.run();

		if (imsapi_2_GetStationsInLine.data.result.return_value) {
			if(appsmith.mode=="EDIT"){
				showAlert('API API_02_Get_Prod_Line error:'+imsapi_2_GetStationsInLine.data.result.return_value, 'error')
			}
		}
		let STATIONS = [];
		for (let i = 0; i < imsapi_2_GetStationsInLine.data.result.machineAssetStructureValues.length/2; i++) {
			STATIONS.push({
				"label" : imsapi_2_GetStationsInLine.data.result.machineAssetStructureValues[i * 2 + 1], // Station
				"value" : imsapi_2_GetStationsInLine.data.result.machineAssetStructureValues[i * 2 ] // Station Description
			})
		}
		storeValue("STATIONS", STATIONS);
		return STATIONS;
	}
}