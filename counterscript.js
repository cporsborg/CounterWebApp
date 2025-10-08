function taelop(){
var tal = document.getElementById("htmltal");
tal = tal.innerHTML;

tal++;

document.getElementById('htmltal').innerHTML = tal;

if (tal == 1000){

  document.getElementById('htmltal').innerHTML = "Så kan du ikke mere";
}
}
