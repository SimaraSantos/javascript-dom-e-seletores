let pilotosF1Atual = document.getElementsByClassName("piloto-f1-atual");
for (let index = 0; index < pilotosF1Atual.length; index += 1) {
  console.log(pilotosF1Atual[index]);
  pilotosF1Atual[index].innerText = "Lewis Hamilton";
}

