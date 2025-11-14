export default {
	myVar1: [],
	testnewDate(){
	//return new Date(1534502994581)
	//return new Date(1372595653365);
	//return new Date("1372595653365");
	//return new Date("1372595653365.10");
	
	return new Date(Number.parseInt("1372595653365"));
	
}
	,	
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
	}
	
	
	
}