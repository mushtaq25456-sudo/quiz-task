    // Task 1


 var inp = prompt("Write A Line").toUpperCase()
 var index = inp.length - 1
 document.write(inp + "<br>")
 document.write("index Of Line:"+ index+"<br>")
 var newInp = inp.replaceAll(" ", "_")
 document.write("Replace space With Underscore:"+ newInp + "<br>")

 if(!inp){
     alert("Please Write A line")
 }