export default {
	
	//lodash
	range:(i=10)=>(_.range(i)),
	range_LGP:(i=10)=>( [...Array(i).keys()] ),
	range_LGP_2:(size=10, startAt =0)=>( [...Array(size).keys()].map(i => i + startAt) ),
characterRange(startChar="A", endChar="z"){
    return String.fromCharCode(...this.range_LGP_2(endChar.charCodeAt(0) -
            startChar.charCodeAt(0)+1, startChar.charCodeAt(0)))
},
	
	mapObjectArraytoObject:(array=this.objectArray)=>{
			return  {...array}
		},
	//see this.ObjectsByKeyExample for expected return#
	
	mapObjectArraytoObjectsByKey:(array=this.objectArray)=>{
			let objectsByKey={}
			let objectByKey={};	
			var valueArray=[];
			const resultKeys=Object.keys(array[0])
			console.log("resultKeys",resultKeys)
			resultKeys.forEach(function(key){
				const mykey=key;
				array.forEach((obj)=>(valueArray.push(obj[mykey])))
				objectByKey[mykey]=valueArray;
				Object.assign(objectsByKey,objectByKey)	; 
				valueArray=[];
			})	
			return objectsByKey;
		
	},
	
	//tonteria + playground
	mapObjectPlayground:(array=this.objectArray)=>{

		console.log("valuesArray length Antwort: " + array.length);
		// Check if valuesArray is defined and is an array
		if (Array.isArray(array) && array.length > 0) {

			let obj={}
			Object.assign(obj,array[0]); 			
			//  console.log(index,value );
			const resultKey=Object.keys(array[0])[0]
			//	console.log(index%entrySize,resultKey,value );
			let entry={}
			entry[resultKey] = Object.values(array[0])[0];
			console.log("entry[resultKey] = Object.values(array[0])[0]",entry);
			entry={};
			//array.map((obj,index)=>(obj=obj[0]))
			let wos=array.map((obj)=>(obj.WORKORDER_NUMBER))
			console.log("array.map((obj)=>(obj.WORKORDER_NUMBER))",wos)

			entry =array.map((obj)=>({"WORKORDER_NUMBER":obj.WORKORDER_NUMBER}))
			console.log('array.map((obj)=>({"WORKORDER_NUMBER":obj.WORKORDER_NUMBER}))',entry)
			//return entry
			//array.reduce((obj, item) =>  Object.assign(obj, item) ,{});
			//		console.log("Object.assign(obj,array[0]):", obj);
		//resultKeys.forEach((key)=>(
			//	arraysByKey[resultKeys[0]]=	array.forEach((obj)=>(

			let wosForEach=[]	
			array.forEach((obj)=>(wosForEach.push(Object.values(obj)[0]) ) )
			console.log("wosForEach",wosForEach)	
			//return wos;
			let objectsByKey={}
			let objectByKey={};	
			var valueArray=[];
			const resultKeys=Object.keys(array[0])
			console.log("resultKeys",resultKeys)
			resultKeys.forEach(function(key){
				const mykey=key;
				array.forEach((obj)=>(valueArray.push(obj[mykey])))
				objectByKey[mykey]=valueArray;
				Object.assign(objectsByKey,objectByKey)	; 
				valueArray=[];
			})	
			return objectsByKey;
		} else {
			// Log or handle error when valuesArray is not an array or empty
			console.log("valuesArray is undefined, not an array, or empty.");

			//   return structuredResults;
		}	 
	},
	//work in progress: now returns flat array
	mapStructuredResults_LGP:(valuesArray, resultKeys) => {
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
				Object.assign(result[j], element)		}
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
	keyArray:["WORKORDER_NUMBER", "WORKORDER_DESC", "WORKORDER_START_DATE", "WORKORDER_STATE", "QUANTITY", "PROCESS_LAYER"],
	objectArray:[
		{
			"WORKORDER_NUMBER": "101006_1",
			"WORKORDER_DESC": "USB-Board 32 GB (APS)",
			"WORKORDER_START_DATE": "0",
			"WORKORDER_STATE": "F",
			"QUANTITY": "120",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "100482",
			"WORKORDER_DESC": "USB-Board 20 GB (F)",
			"WORKORDER_START_DATE": "1384789294871",
			"WORKORDER_STATE": "S",
			"QUANTITY": "40",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "100646",
			"WORKORDER_DESC": "Board 330 Watt (SimulationClient)",
			"WORKORDER_START_DATE": "1417504936585",
			"WORKORDER_STATE": "S",
			"QUANTITY": "100000",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "101005",
			"WORKORDER_DESC": "USB-Board 32 GB (APS)",
			"WORKORDER_START_DATE": "0",
			"WORKORDER_STATE": "F",
			"QUANTITY": "240",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "101634",
			"WORKORDER_DESC": "USB-Board 64 GB",
			"WORKORDER_START_DATE": "0",
			"WORKORDER_STATE": "F",
			"QUANTITY": "40",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "100170",
			"WORKORDER_DESC": "Power Supply compact 330 Watt",
			"WORKORDER_START_DATE": "1358166497227",
			"WORKORDER_STATE": "S",
			"QUANTITY": "10000",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "100220",
			"WORKORDER_DESC": "Board 330 Watt",
			"WORKORDER_START_DATE": "1372591201181",
			"WORKORDER_STATE": "S",
			"QUANTITY": "10000",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "100222",
			"WORKORDER_DESC": "Board 480 Watt",
			"WORKORDER_START_DATE": "0",
			"WORKORDER_STATE": "F",
			"QUANTITY": "10000",
			"PROCESS_LAYER": "0"
		},
		{
			"WORKORDER_NUMBER": "101635",
			"WORKORDER_DESC": "USB-Board 16 GB",
			"WORKORDER_START_DATE": "1490014802274",
			"WORKORDER_STATE": "S",
			"QUANTITY": "30",
			"PROCESS_LAYER": "0"
		}],
ObjectsByKeyExample:{ 
	"WORKORDER_NUMBER": [
    "101006_1",
    "100482",
    "100646",
    "101005",
    "101634",
    "100170",
    "100220",
    "100222",
    "101635"
  ],
  "WORKORDER_DESC": [
    "USB-Board 32 GB (APS)",
    "USB-Board 20 GB (F)",
    "Board 330 Watt (SimulationClient)",
    "USB-Board 32 GB (APS)",
    "USB-Board 64 GB",
    "Power Supply compact 330 Watt",
    "Board 330 Watt",
    "Board 480 Watt",
    "USB-Board 16 GB"
  ],
  "WORKORDER_START_DATE": [
    "0",
    "1384789294871",
    "1417504936585",
    "0",
    "0",
    "1358166497227",
    "1372591201181",
    "0",
    "1490014802274"
  ],
  "WORKORDER_STATE": [
    "F",
    "S",
    "S",
    "F",
    "F",
    "S",
    "S",
    "F",
    "S"
  ]}
}