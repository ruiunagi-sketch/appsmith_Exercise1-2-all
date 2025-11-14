export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	init_store () {
		storeValue('STATION_LOGIN','03110010')
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	pageinit:async () => {
		try {
			storeValue('STATION_LOGIN','03110010');
			const apidata = await imsapi_0_login.run();
	//		await js_1_getLinesToJson.getLines();
		} 
		catch (e) {
		}	
	}
	}