export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	createStructuredResults: (valuesArray, resultKeys) => {
		var structuredResults = [];
		// Logging array lengths
		console.log("valuesArray length Antwort: " + valuesArray.length);
		console.log("resultKeys length Antwort: " + resultKeys.length);
		// Check if valuesArray is defined and is an array
		if (Array.isArray(valuesArray) && valuesArray.length > 0 && Array.isArray(resultKeys)) {
			var entrySize = resultKeys.length; // Number of properties per entry
			for (var i = 0; i < valuesArray.length; i += entrySize) {
				var entry = {};
				for (var j = 0; j < entrySize && (i + j) < valuesArray.length; j++) {
					var key = resultKeys[j];
					var value = valuesArray[i + j];
					entry[key] = value;
				}
				structuredResults.push(entry);
			}
		} else {
			// Log or handle error when valuesArray is not an array or empty
			console.log("valuesArray is undefined, not an array, or empty.");
		}
		return structuredResults;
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
	},
	//work in progress: now returns flat array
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
				//  console.log(index,value );
				const resultKey=resultKeys[index%entrySize]
				console.log(index%entrySize,resultKey,value );
				entry[resultKey] = value;
				return entry
			});


			//console.log(structuredResults)
			let result=[]
			let result_length = structuredResults.length/entrySize;
			/*	  for (var element, i = 0; element =structuredResults[i++];)  {

				let j = Math.floor(i/entrySize)
				if (i<result_length) result[i]={}; 
				Object.assign(result[j], element)

		}
		*/
			//	console.log("result_length",result_length)
			structuredResults.forEach(function(element,index){
				let j = Math.floor(index/entrySize)
				if (index<result_length) result[index]={}; 
				Object.assign(result[j], element)
				return element
			})

			return result;
			//	structuredResults.forEach( )


		} else {
			// Log or handle error when valuesArray is not an array or empty
			console.log("valuesArray is undefined, not an array, or empty.");
		}
		//   return structuredResults;
	},
	mapStructuredResults_LGP_test(){return this.mapStructuredResults_LGP(this.valuesArray,this.keyArray)},

	mapStructuredResults_LGP_2: (valuesArray, resultKeys) => {
		var structuredResults = [];
		// Logging array lengths
		console.log("valuesArray length Antwort: " + valuesArray.length);
		console.log("resultKeys length Antwort: " + resultKeys.length);
		// Check if valuesArray is defined and is an array
		if (Array.isArray(valuesArray) && valuesArray.length > 0 && Array.isArray(resultKeys)) {
			const entrySize = resultKeys.length;
			structuredResults =valuesArray.map(function(value,index){
				let entry={} 
				//const i =index;
				//  console.log(index,value );
				const resultKey=resultKeys[index%entrySize]
				//	console.log(index%entrySize,resultKey,value );
				entry[resultKey] = value;
				return entry
			});
			//return structuredResults;
			let result=[]
			let result_length = structuredResults.length/entrySize;
			for (var i=0; i < result_length; i++)  {
				//let arr=[];
				result.push(structuredResults.slice(i,i+entrySize).reduce((obj, item) =>  Object.assign(obj, item) ,{}))
				//console.log(i, structuredResults.slice(i,i+entrySize))
				//arr=structuredResults.slice(i,i+entrySize)
				//var object = arr.reduce((obj, item) =>  Object.assign(obj, item) ,{});
				//result.push(object)
			}
			return result;
		} else {
			// Log or handle error when valuesArray is not an array or empty
			console.log("valuesArray is undefined, not an array, or empty.");
		}

	},
	mapStructuredResults_LGP_2_test(){return this.mapStructuredResults_LGP_2(this.valuesArray,this.keyArray)},
	valuesArray:[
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
		"0"], 
	keyArray:["WORKORDER_NUMBER", "WORKORDER_DESC", "WORKORDER_START_DATE", "WORKORDER_STATE", "QUANTITY", "PROCESS_LAYER"]


}