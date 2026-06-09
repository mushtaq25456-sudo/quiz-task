    // Task 2

var Num = +prompt("Write A Three Decimal Places Number")
var index = Num.toString().lastIndexOf(Num)
var contain = Num.toString().includes(".")
var round = Math.round(Num)
var round2 = Math.floor(Num * 100) / 100
document.write("Number:"+ Num + "<br>" )
document.write("Round To Closest Integer:"+ round + "<br>")
document.write("Round TO 2 Decimal Places:" + round2 + "<br>")