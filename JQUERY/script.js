$(document).ready(function(){

/*1*/
$("p").css("color","blue");


/*2*/
$("#ocultarIMG").click(function(){
$("#IMG1").hide();
});


/*3*/
$("#listaColor").hover(function(){
$(this).css("background","lightgray");
}, function(){
$(this).css("background","white");
});


/*4*/
$("#mostrar").click(function(){
let valor = $("#texto").val();
alert(valor);
});


/*5*/
$("#IMG2").dblclick(function(){
$(this).width($(this).width()/2);
});


/*6*/
$(document).ready(function(){

$("table tr").hover(function(){

$(this).css("background","orange");

}, function(){

$(this).css("background","white");

});

});


/*7*/
$("#formulario").submit(function(e){

let campo = $("#campo").val();

if(campo === ""){
e.preventDefault();
$("#error").text("Error. el campo esta vacío");
}

});


/*8*/
$("#contenedor").contextmenu(function(e){
e.preventDefault();
$(this).text("click derecho detectado");
});


/*9*/
$("#enlace").click(function(e){
e.preventDefault();
console.log("El enlace fue presionado pero no redirige");
});

});