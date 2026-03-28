// Travel Packing List and Replacement
const packingList = ["clothes", "toothbrush", "passport", "camera"];

const itemToCheck = "passport";
const replacementItem = "sunglasses";

const index = packingList.indexOf(itemToCheck);
console.log(index);

if(index !== -1){
    packingList.splice(index, 1, replacementItem);
}
// TODO: Find the index of itemToCheck in the packingList
const packingListIndex = packingList[0];
console.log(packingListIndex);
// TODO: Replace itemToCheck with replacementItem in the packingList using the index found

// Print out the results
console.log("Updated Packing List: " + packingList);