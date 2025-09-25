<?php
$conexion = new mysqli("localhost", "usuario", "contraseña", "cuidatechlab");

$nombre = $_POST['nombre'];
$cct = $_POST['cct'];
$nivel = $_POST['nivel'];
$estado = $_POST['estado'];
$municipio = $_POST['municipio'];
$director = $_POST['director'];
$correo = $_POST['correo'];

$sql = "INSERT INTO escuelas (nombre, cct, nivel, estado, municipio, director, correo)
        VALUES ('$nombre', '$cct', '$nivel', '$estado', '$municipio', '$director', '$correo')";

if ($conexion->query($sql) === TRUE) {
  echo "Escuela registrada correctamente.";
} else {
  echo "Error: " . $conexion->error;
}

$conexion->close();
?>