let parkingState = [
  [1, 0, 1, 1],
  [0, 0, 0, 2],
  [1, 1, 2, 1],
  [2, 1, 1, 1]
]

// Your code here
function getParkingLotState(mat){
  let total = 0
  let available = 0
  let occupied = 0

  for(let row of mat){
    for(let slot of row){
      if(slot != 0){
        total += 1
        if(slot == 2){
          available += 1
        }
      }
    }
  }
  occupied = total - available

  let state = {
    "totalSlots" : total,
    "availableSlots": available,
    "occupiedSlots": occupied
  }

  return state
}


console.log(getParkingLotState(parkingState))
