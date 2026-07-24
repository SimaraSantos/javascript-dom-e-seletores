console.log(
  (document.getElementById("filme").innerText = "Em busca da felicidade"),
);

const resumo = document.getElementsByClassName("lenda");
//Usa CRASES (`) para aceitar o texto com quebras de linha
resumo[0].innerText = `Baseado em uma história real, o 
filme acompanha a trajetória de Chris Gardner
 (interpretado por Will Smith), um pai de família que
 enfrenta uma crise financeira devastadora nos anos 
  1980 em São Francisco. Após investir todas as suas 
  economias em scanners médicos portáteis que se provam
 difíceis de vender, Chris vê sua vida ruir: sua esposa
 o deixa, ele perde o apartamento por falta de 
 pagamento e passa a morar na rua com seu filho pequeno, 
 Christopher (Jaden Smith).`;

const subtitulo = document.getElementsByClassName("piloto-f1-atual");
subtitulo[1].innerText = "Principais informações.";
subtitulo[1].style.color = "blue";
subtitulo[1].style.fontStyle = "italic"; // ✅ Usa a mesma variável!

subtitulo[2].innerText = "Direção:Gabriele Muccino, Roteirista: Steven Conrad";

subtitulo[0].innerText = "Nos cinemas em 01 de Abril.";
