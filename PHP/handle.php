<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>

<body>
  <form action="php.php" method="post" enctype="multipart/form-data">
    Part image: <input type="file" name="pimage" placeholder="Part image" required><br>
    Part name: <input type="text" name="pname" placeholder="Part Name" required><br>
    Part model: <input type="text" name="pmodel" placeholder="Part model" required><br>
    <!-- Part Catagory: <input type="text" name="pcat" placeholder="Part Catagory" required><br> -->
    Part Catagory: <select name="pcat" id="">
      <option value="">Part Catagory</option>
      <option value="Mechanical Parts">Mechanical Parts</option>
      <option value="Oils and Fluids">Oils and Fluids</option>
      <option value="Accessories and Equipments">Accessories and Equipments</option>
      <option value="Tools">Tools</option>
      <option value="Car Detailing">Car Detailing</option>
    </select><br>

    Part Des: <input type="text" name="pdes" placeholder="Part Des" required><br>
    <!-- Part Des: <textarea name="pdes" id="" cols="30" rows="10" placeholder="Part Des"></textarea><br> -->
    Part Year: <input type="text" name="pyear" placeholder="Part Year" required><br>
    Part Price: <input type="text" name="pprice" placeholder="Part Price" required><br>
    Part Quantity: <input type="text" name="pquan" placeholder="Part Quantity" required><br><br>

    Car Brand: <input type="text" name="cbrand" placeholder="Car Brand" required><br>
    Car Name:<input type="text" name="cname" placeholder="Car Name" required><br>
    Car type:<input type="text" name="ctype" placeholder="Car type" required><br>
    Car Cons:<input type="text" name="cconsum" placeholder="Car cons" required><br>
    Car Year:<input type="text" name="cyear" placeholder="Car year" required><br>
    <input type="submit" name="submit" value="Submit">
  </form>
</body>

</html>