export default {
	
	///set visibibly per script in init
	
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 () {
		//	use async-await or promises
		//	await storeValue('varName', 'hello world')
	},
		mapStructuredResults_LGP: (valuesArray, resultKeys) => {
    var structuredResults = [];
    // Logging array lengths
    console.log("valuesArray length Antwort: " + valuesArray.length);
    console.log("resultKeys length Antwort: " + resultKeys.length);
    // Check if valuesArray is defined and is an array
    if (Array.isArray(valuesArray) && valuesArray.length > 0 && Array.isArray(resultKeys)) {
			const entrySize = resultKeys.length;
			//return structuredResults = resultKeys.map(function(resultKey,index){
	     structuredResults =valuesArray.map(function(value,index){
	        				let entry={} 
									const i =index;
	 								//value var value = valuesArray[i];
				        //  console.log(index,value );
          					const resultKey=resultKeys[index%entrySize]
										console.log(index%entrySize,resultKey,value );
										entry[resultKey] = value;
										return entry
										 });
			//console.log(structuredResults)
		let result=[]
		let result_length = structuredResults.length%entrySize;
			console.log("result_length",result_length)
			structuredResults.forEach(function(element,index){
					//	let i = result_length;
				let i = (index%entrySize)
				let j = Math.floor(index/entrySize)
				if (j==0) result[index]={}; 
				Object.assign(result[j], element)
				return element
			//if (j==result_length-1)result.push(result[j])
			})
			
		return result;
	//	structuredResults.forEach( )
	
			
	    } else {
      // Log or handle error when valuesArray is not an array or empty
      console.log("valuesArray is undefined, not an array, or empty.");
    }
 //   return structuredResults;
  },
	mapStructuredResults_test(){return this.mapStructuredResults_LGP( [
      "100229",
      "USB-Board 20 GB",
      "0",
      "F",
      "10000",
      "0",
      "101006_2",
      "USB-Board 32 GB (APS)",
      "0",
      "F",
      "120",
      "0",
      "101636",
      "USB-Board 32 GB",
      "1490014802274",
      "S",
      "30",
      "0",
      "101634",
      "USB-Board 64 GB",
      "0",
      "F",
      "40",
      "0",
      "100228",
      "USB-Board 10 GB",
      "1372497581130",
      "S",
      "10000",
      "0"], ["WORKORDER_NUMBER", "WORKORDER_DESC", "WORKORDER_START_DATE", "WORKORDER_STATE", "QUANTITY", "PROCESS_LAYER"])}
			
}
}