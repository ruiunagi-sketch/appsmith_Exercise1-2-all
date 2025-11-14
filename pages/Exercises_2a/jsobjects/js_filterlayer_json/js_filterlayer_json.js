export default {

	async filterSelection () {
//Filter is selected off
		await js_3_getworkorderToJson.getWorkorder();
		let WO_TABLE = appsmith.store.WORKORDER;
	if (FilterforLayerswitch.isSwitchedOn) {
		return this.filterT(WO_TABLE, ProcessLayerSelect.selectedOptionValue);
	} else {
		return appsmith.store.WORKORDER;
	}

},
	
	async filterT (T, pl) {
		let a = [];
		for (let i=0; i < T.length; i++) {
			if (T[i].PROCESS_LAYER == pl) {
				a.push(T[i]);
			}
		}
		return a;
	}
}