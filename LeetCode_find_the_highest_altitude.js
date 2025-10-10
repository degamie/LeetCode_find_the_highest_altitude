var largestAltitude = function(gain) { 
   //New approach
  //T(C(N))==O(N)  and S(C(N))==O(1) as it requires const space iteraritvely
       let highest = 0;//initializing Var
    let path = 0

    for (let i = 0; i < gain.length; i++) {//Gain's Length Iteration
        path += gain[i]//inncr. Gain's Path
      
        if (path > highest) {//assigning Huighest Path
          highest = path   
        }
    }
    return highest//Printing Highest
    };

  //Old Approach
 
    // let highest = 0;
    // let path = 0;
    // for (let i = 0; i < gain.length; i++) {
    //     path += gain[i]
    // }
    // return highestl

    // let alt=0;
    // let best=0;
    // for(let g of gain){
    //     alt+=g;
    //     if(alt>best){
    //         best=alt;
    //     }
    //         return best;
    // }
          // let max=0;
    // for(let i=0;i<gain[i];i++){     
    //     if(gain[i]===0){
    //         max+=Math.max(max,gain[i]);
    //     }gain[i]+=gain[i-1];
    //  max+=Math.max(max,gain[i]); }
    //  return max;  // while(gain.length!=0){
   
