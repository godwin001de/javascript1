// javascript program to print multiplication tables (1-12)

for (let a = 1; a <= 12; a++ ) {
  console.log("Multiplication table of" + a);
 
    for (let j = 1; j <= 12; j++) {
      console.log(a + " x " + j + " = " + (a * j));
    }
    console.log("------------");
  }
