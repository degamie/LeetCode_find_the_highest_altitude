class Solution {
  //New Approach
  //T(C(N)==O(N) and S(C(N))==O(1) as it reuqires const. space alloc iteraatively 
    public int largestAltitude(int[] gain) {//largestAltitude method declare
        int max = 0;//initialzing  max
        for(int i = 0; i < gain.length; i++){//gain's Arr's Itetration
            if(i == 0){//Checking Biker's 0th indx Gained Alt.
                max = Math.max(max, gain[i]);//Max's Alt.'s Calc.
                continue;//Traversing To Next Gained Stmt
            }
            gain[i] += gain[i-1];// Max. Gain's Indxing
            max = Math.max(max, gain[i]);//Updating Max's Gain Val
        }
        return max;//Printing Output
    }
}
//Old Approach
        //  int n=gain.length;
        // int out=0;
        // for(int i=0;i<n;i++){
        //     for(int j=i+1;j<n+1;j++){
        //         if(gain[j]>gain[i]){
        //             gain[i]=gain[i]+gain[j];
        //             out+=Math.max(gain[i],gain[j]);
        //         }else out+=0;
        // }
        // }return out;
//     }
// }
