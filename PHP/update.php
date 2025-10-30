<?php
session_start();

$con = mysqli_connect('localhost', 'root', '', 'spareparts');

if (isset($_POST['updateUser'])) {

  $customer = $_SESSION['Customer'];

  $cname = $_POST['cname'];
  $cuname = $_POST['cuname'];
  $cpass = $_POST['cpass'];
  $cphnum = $_POST['cphnum'];
  $ccity = $_POST['ccity'];

  $cId = $customer['C_ID'];


  $updateUserQuery = "UPDATE `customers` SET `C_Name`='$cname',`C_UserName`='$cuname',`C_Password`='$cpass',`C_PhoneNum1`='$cphnum', `C_City`='$ccity'  WHERE C_ID = '$cId'";
  mysqli_query($con, $updateUserQuery);
  header('Location: ../pages/profile.php?show=Profile');
}
