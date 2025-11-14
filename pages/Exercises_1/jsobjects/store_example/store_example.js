export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	clean(){
		//removeValue('store.LINE_PAYLOAD.line');
		//to do: setLocale_EN or DE
		 clearStore(); 
			storeValue('StationNr','03110010');
			return appsmith.store.StationNr;
	},
	async store_Wo() {
		trGetStationSetting.run()
		storeValue('activeWo_data', trGetStationSetting.data.result);
		//TO DO:ConsoleLog
		console.log('activeWo_data:'+JSON.stringify(appsmith.store.activeWo_data));
		return appsmith.store.activeWo_data
	}
}