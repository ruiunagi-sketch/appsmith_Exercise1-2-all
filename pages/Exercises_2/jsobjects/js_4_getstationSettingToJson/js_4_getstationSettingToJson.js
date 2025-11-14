export default {

	async getStation () {

		await imsapi_4_trGetStationSetting.run();
		if (imsapi_4_trGetStationSetting.data.result.return_value) {
			showAlert('No Workorder activated', 'error');
		}
		let GETSTATION = [];
		for (let i = 0; i < imsapi_4_trGetStationSetting.data.result.stationSettingResultValues.length/6; i++) {
			GETSTATION.push({
				"WORKORDER_NUMBER" : imsapi_4_trGetStationSetting.data.result.stationSettingResultValues[i * 6], // WORKORDER_NUMBER
				"WORKORDER_DESC" : imsapi_4_trGetStationSetting.data.result.stationSettingResultValues[i * 6 + 1], // WORKORDER_DESC
				"WORKORDER_START_DATE" : imsapi_4_trGetStationSetting.data.result.stationSettingResultValues[i * 6 + 2], //  WORKORDER_START_DATE
				"WORKORDER_STATE" : imsapi_4_trGetStationSetting.data.result.stationSettingResultValues[i * 6 + 3], // WORKORDER_STATE
				"QUANTITY" : imsapi_4_trGetStationSetting.data.result.stationSettingResultValues[i * 6 + 4], // QUANTITY
				"PROCESS_LAYER" : imsapi_4_trGetStationSetting.data.result.stationSettingResultValues[i * 6 + 5] // PROCESS_LAYER
			})
		}
		storeValue("STATIONSETTING", GETSTATION);
		return GETSTATION;
	},
	async displayActiveWO(){
		const result = await this.getStation();
		return result[0].WORKORDER_NUMBER +" - "+ result[0].WORKORDER_DESC;
		//return this.getStation.data[0].WORKORDER_DESC;
	}
}