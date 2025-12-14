function calculate() {
    let p,m,pf,f;
    try{
     p = Number(document.getElementById("prelims").value);
     m = Number(document.getElementById("midterms").value);
     pf = Number(document.getElementById("prefinals").value);
     f = Number(document.getElementById("finals").value);
          if (!p || !m || !pf || !f) {
        throw new Error("All fields are required");
    }
           let avg = (p + m + pf) / 3 * 0.60;
           let total = (f * 0.40) + avg ;
    document.getElementById("avg").textContent = total.toFixed(2);

      if (total >= 59.50 && total <= 64.99) {
        result("Passed", "3.00");
    } else if (total >= 65.50 && total <= 70.49) {
        result("Passed", "2.75");
    } else if (total >= 70.50 && total <= 75.99) {
        result("Passed", "2.50");
    } else if (total >= 76.00 && total <= 81.49) {
        result("Passed", "2.25");
    } else if (total >= 81.50 && total <= 86.49) {
        result("Passed", "2.00");
    } else if (total >= 86.50 && total <= 91.49) {
        result("Passed", "1.75");
    } else if (total >= 91.50 && total <= 94.49) {
        result("Passed", "1.50");
    } else if (total >= 94.50 && total <= 97.49) {
        result("Passed", "1.25");
    } else if (total >= 97.50 && total <= 100) {
        result("Passed", "1.00");
    } else {
        result("Failed", "5.00");
    }
      
    }catch(e){
     alert("Please enter numbers in all fields.");
    }
    
 function result(status, gwa) {
    document.getElementById("result").textContent = status;
    document.getElementById("gwa").textContent = gwa;
}
    
}
function reset(){
    document.getElementById("prelims").value = "";
    document.getElementById("midterms").value = "";
    document.getElementById("prefinals").value = "";
    document.getElementById("finals").value = "";

    document.getElementById("gwa").textContent = "---";
    document.getElementById("result").textContent = "---";
    document.getElementById("avg").textContent = "---";
}
