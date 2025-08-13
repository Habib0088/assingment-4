// Problem - 5 

function  resultReport( marks ) {
    if(!Array.isArray(marks)){
        return "Invalid";
    }
    let resultInformation={};
    let sum=0
    let size=marks.length;
    let passed=0;
    let failed=0;
    for(let number of marks){
        sum=sum+number;
    }
    let average=Math.round(sum/size);

   for(let number of marks){
     if(number>=40){
        passed++
    }
    else{
        failed++;
    }
   }
    resultInformation.finalScore=average;
    resultInformation.pass=passed;
    resultInformation.fail=failed;
    return resultInformation;
}
