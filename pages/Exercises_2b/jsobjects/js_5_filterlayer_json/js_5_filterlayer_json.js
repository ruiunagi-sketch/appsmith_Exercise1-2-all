export default {

	async filterSelection () {
//Filter is selected off
		await js_3_getworkorderToJson.getWorkorder();
		let WO_TABLE = appsmith.store.WORKORDER;
	if (FilterforLayerswitch.isSwitchedOn) {
		console.log("all",WO_TABLE);
		console.log("top",this.filterT(WO_TABLE,0));
		console.log("bottom", this.filterT(WO_TABLE,1));
		console.log("indep",this.filterT(WO_TABLE,2));
		WO_TABLE= this.filterT(WO_TABLE, ProcessLayerSelect.selectedOptionValue);
		
		console.log(WO_TABLE);
		storeValue("WORKORDER", WO_TABLE);
		return  appsmith.store.WORKORDER;
	} else {
		return appsmith.store.WORKORDER;
	}

},
	
	 filterT (T, pl) {
		let a = [];
		for (let i=0; i < T.length; i++) {
			if (T[i].PROCESS_LAYER == pl) {
				a.push(T[i]);
			}
		}
		return a;
	}
}