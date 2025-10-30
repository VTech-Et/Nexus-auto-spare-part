<?php
session_start();
$sellerId = $_SESSION['S_ID'];

$pimage = $_FILES['pimage'];
$pname = $_POST['pname'];
$pmodel = $_POST['pmodel'];
$pcat = $_POST['pcat'];
$pdes = $_POST['pdes'];
$pyear = $_POST['pyear'];
$pprice = $_POST['pprice'];
$pquan = $_POST['pquan'];
$cbrand = strtoupper($_POST['cbrand']);
$cname = strtoupper($_POST['cname']);
$ctype = strtoupper($_POST['ctype']);
$cconsum = strtoupper($_POST['cconsum']);
$cyear = $_POST['cyear'];



$con = mysqli_connect('localhost', 'root', '', 'spareparts');
if (mysqli_connect('localhost', 'root', '', 'spareparts')) {
  $sql = "SELECT * FROM `cars` WHERE Car_Brand = '$cbrand' AND Car_Name = '$cname' AND Car_Type = '$ctype' AND Car_Consumption = '$cconsum' AND Car_Year = $cyear";
  $result = mysqli_query($con, $sql);
  $row = mysqli_fetch_assoc($result);
  // print_r($result);
  if (!$row && $cbrand != '') {
    $addCarQuery = "INSERT INTO Cars (Car_Brand, Car_Name, Car_Type, Car_Consumption, Car_Year) VALUES ('$cbrand','$cname','$ctype','$cconsum',$cyear);";
    $bringIdQuery = "SELECT Car_Id FROM Cars ORDER BY Car_Id DESC LIMIT 1;";

    mysqli_query($con, $addCarQuery);
    $bringId = mysqli_query($con, $bringIdQuery);
    $carId = mysqli_fetch_assoc($bringId)['Car_Id'];
    echo $carId;
    // echo "No Data";
  } else if (!$row && $cbrand == '') {
    $carId = "NULL";
  } else {
    $carId = $row['Car_Id'];
    echo $carId;
  }
  $pimagename = $pimage['name'];
  move_uploaded_file($pimage['tmp_name'], 'uploads/Parts/' . $pimagename);
  $pimagepath = "uploads/Parts/" . $pimagename;

  $addPartQuery = "INSERT INTO parts (P_Image, P_Name, P_Model, Catagory, P_Des, P_Year, P_Price, P_Quantity, Car_Id) 
                    VALUES ('$pimagepath','$pname','$pmodel','$pcat',
                    'Critical for the engine''s valve. Regular replacement is essential to prevent potential damage.',
                    $pyear,'$pprice','$pquan',$carId);";
  mysqli_query($con, $addPartQuery);

  $fetchPartIdQuery = "SELECT P_Id FROM parts ORDER BY P_Id DESC LIMIT 1";
  $part = mysqli_fetch_assoc(mysqli_query($con, $fetchPartIdQuery));
  $partId = $part['P_Id'];
  $selledItemsQuery = "INSERT INTO selleditem(Seller_Id, P_Id) VALUES ('$sellerId', '$partId')";
  mysqli_query($con, $selledItemsQuery);
  header('Location: ../pages/profileSeller.php?sellerprofile=Add%20Part');
}
