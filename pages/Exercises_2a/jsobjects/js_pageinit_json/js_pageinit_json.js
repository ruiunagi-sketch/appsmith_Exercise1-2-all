export default {
	myVar1: [],
	myVar2: {},
	init_store () {
		storeValue('STATION_LOGIN','03110010')
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	pageinit:async () => {
		try {
			clearStore(); 
			//	debugger;
			storeValue('STATION_LOGIN','03110010');
			await imsapi_0_login.run((data) => {this.success(data);}, (err) => {showAlert(JSON.stringify(err), 'error');console.log(err); this.fail();});
			//debugger;
			//	await js_1_getLinesToJson.getLines();
			return;
		}
		catch{}
	},
	success:async (apiData) => {

		console.log("Main.jsLogin.success");

		if (apiData.result.return_value != 0) {			
			console.log("Keine ausreichenden Rechte um diesen Client zu starten");
		}//await imsapi_1_GetLine.run();
		await js_1_getLinesToJson.getLines();
		return;
	} 
	,
	fail(){}

}