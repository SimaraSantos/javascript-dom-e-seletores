const header = document.querySelector('#header-container');
header.style.backgroundColor = 'rgb(0, 176, 105)';

const emergencytasks = document.querySelector('.emergency-tasks');
emergencytasks.style.backgroundColor = 'rgb(255, 159, 132)';


const emergency = document.querySelectorAll('.emergency-tasks h3');

for (let index = 0; index < emergency.length; index += 1){
const headerItem = emergency [index];
headerItem.style.backgroundColor = 'rgb(165, 0, 243)';
}



const noEmergencyTasks = document.querySelector('.no-emergency-tasks');
noEmergencyTasks.style.backgroundColor = 'rgb(249, 219, 94)';


const noEmergency = document.querySelectorAll('.no-emergency-tasks h3');
 
for (let index = 0; index < noEmergency.length; index += 1){   
   const headerItem = noEmergency [index];
    headerItem.style.backgroundColor = 'rgb(44, 146, 146)';
}


const footer = document.getElementById('footer-container');
footer.style.backgroundColor = 'rgb(0, 53, 51)';
