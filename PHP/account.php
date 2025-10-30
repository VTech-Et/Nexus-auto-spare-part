<?php
session_start();

$con = mysqli_connect('localhost', 'root', '', 'spareparts');

if (isset($_POST['signup'])) {
  if ($_POST['name'] != '' && $_POST['email'] != '' && $_POST['password'] != '') {
    if ($con) {
      // echo 'conn';

      // print_r($_SESSION['connection']);

      $name = $_POST['name'];
      $email = $_POST['email'];
      $password = $_POST['password'];

      $checkEmailQuery = "SELECT C_ID FROM customers WHERE C_UserName = '$email'";
      $checkEmail = mysqli_fetch_assoc(mysqli_query($con, $checkEmailQuery));

      if ($checkEmail) {
        if (str_contains($_SERVER['HTTP_REFERER'], 'index.php'))
          header('Location: ../index.php?signuperror=Email already Used');
        else if (str_contains($_SERVER['HTTP_REFERER'], 'product.php'))
          header('Location: ../product.php?signuperror=Email already Used');
      } else {
        $addUserQuery = "INSERT INTO customers(C_Name, C_UserName, C_Password) VALUES ('$name', '$email', '$password')";
        $addUser = mysqli_query($con, $addUserQuery);

        if ($addUser) {
          $getUserIDQuery = "SELECT C_ID FROM customers WHERE C_UserName = '$email'";
          $user = mysqli_fetch_assoc(mysqli_query($con, $getUserIDQuery));
          echo $user['C_ID'];
          $_SESSION['C_ID'] = $user['C_ID'];
          $_SESSION['C_Name'] = $name;
          $_SESSION['C_UserName'] = $email;
          if (str_contains($_SERVER['HTTP_REFERER'], 'index.php'))
            header('Location: ../index.php');
          else if (str_contains($_SERVER['HTTP_REFERER'], 'product.php'))
            header('Location: ../product.php');
        }
      }
    }

    // mysqli_close($con);
  }
} else if (isset($_POST['login'])) {
  if ($_POST['email'] != '' && $_POST['password'] != '') {
    if ($con) {
      $email = $_POST['email'];
      $password = $_POST['password'];

      $checkEmailQuery = "SELECT C_ID, C_Password, C_Name FROM customers WHERE C_UserName = '$email'";
      $checkEmail = mysqli_fetch_assoc(mysqli_query($con, $checkEmailQuery));
      if ($checkEmail) {
        if ($checkEmail['C_Password'] == $password) {
          $_SESSION['C_ID'] = $checkEmail['C_ID'];
          $_SESSION['C_Name'] = $checkEmail['C_Name'];
          $_SESSION['C_UserName'] = $email;
          if (str_contains($_SERVER['HTTP_REFERER'], 'index.php'))
            header('Location: ../index.php');
          else if (str_contains($_SERVER['HTTP_REFERER'], 'product.php'))
            header('Location: ../product.php');
        } else {
          if (str_contains($_SERVER['HTTP_REFERER'], 'index.php'))
            header('Location: ../index.php?loginerror=Incorrect Password');
          else if (str_contains($_SERVER['HTTP_REFERER'], 'product.php'))
            header('Location: ../product.php?loginerror=Incorrect Password');
        }
      } else {
        if (str_contains($_SERVER['HTTP_REFERER'], 'index.php'))
          header('Location: ../index.php?loginerror=Email not Registered');
        else if (str_contains($_SERVER['HTTP_REFERER'], 'product.php'))
          header('Location: ../product.php?loginerror=Email not Registered');
      }
    }
  }
} else if (isset($_POST['register'])) {
  if ($_POST['name'] != '' && $_POST['email'] != '' && $_POST['password'] != '') {
    if ($con) {
      // echo 'conn';

      // print_r($_SESSION['connection']);

      $name = $_POST['name'];
      $email = $_POST['email'];
      $password = $_POST['password'];
      $liscence = $_FILES['file'];

      $checkEmailQuery = "SELECT Seller_Id FROM seller WHERE Seller_UserName = '$email'";
      $checkEmail = mysqli_fetch_assoc(mysqli_query($con, $checkEmailQuery));

      if ($checkEmail) {
        header('Location: ../company_register_page.php?registererror=Email already Used');
      } else {
        $liscenceName = $liscence['name'];
        move_uploaded_file($liscence['tmp_name'], 'uploads/SellerLiscene/' . $liscenceName);
        $liscencePath = "uploads/SellerLiscene/" . $liscenceName;

        $addSellerQuery = "INSERT INTO seller(Seller_CompName,Seller_Liscence, Seller_UserName, Seller_Pass)
                       VALUES ('$name', '$liscencePath', '$email', '$password')";
        $addSeller = mysqli_query($con, $addSellerQuery);

        if ($addSeller) {
          $getSellerIDQuery = "SELECT C_ID FROM customers WHERE C_UserName = '$email'";
          $seller = mysqli_fetch_assoc(mysqli_query($con, $getSellerIDQuery));
          echo $seller['Seller_Id'];
          $_SESSION['S_ID'] = $seller['Seller_Id'];
          $_SESSION['S_Name'] = $name;
          $_SESSION['S_UserName'] = $email;
          header('Location: ../pages/profileSeller.php?sellerprofile=Profile');
        }
      }
    }

    // mysqli_close($con);
  }
} else if (isset($_POST['seller'])) {
  if ($_POST['email'] != '' && $_POST['password'] != '') {
    if ($con) {
      $email = $_POST['email'];
      $password = $_POST['password'];

      $checkEmailQuery = "SELECT Seller_Id, Seller_Pass, Seller_CompName FROM seller WHERE Seller_UserName = '$email'";
      $checkEmail = mysqli_fetch_assoc(mysqli_query($con, $checkEmailQuery));
      if ($checkEmail) {
        if ($checkEmail['Seller_Pass'] == $password) {
          $_SESSION['S_ID'] = $checkEmail['Seller_Id'];
          $_SESSION['S_Name'] = $checkEmail['Seller_CompName'];
          $_SESSION['S_UserName'] = $email;
          header('Location: ../pages/profileSeller.php?sellerprofile=Profile');
        } else {
          header('Location: ../company_login_page.php?loginerror=Incorrect Password');
        }
      } else {
        header('Location: ../company_login_page.php?loginerror=Email not Registered');
      }
    }
  }
}
