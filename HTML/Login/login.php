<?php
include 'dbconn.php';
if (isset($_POST['submit']))
{
  $email=$_POST['username'];
  $password=$_POST['pwd'];

  $sql="select *from Registration where email='$email'";
  $rs=mysqli_query($con,$sql);
  $row=mysqli_fetch_array($rs);
  if(empty($row))
  {
   echo '<script>
  alert("Invalid username");
  document.location="login.php";
  </script>';
  }
  else
  {
    $upass=$row['password'];
    if($password==$upass)
   {
    echo'<script>
    alert("Logged In Successfully");
    document.location="userhome.php";
    </script>';
   }
   else
    {
    echo'<script>
    alert("Invalid Password");
    document.location="login.php";
    </script>';
   }

  }


}
?>
