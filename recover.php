<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Recover Password</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="recover.css">
</head>
<body>
    <div class="container">
        <h1 class="form-title">Recover Password</h1>
        <form method="post" action="send_recovery_email.php">
            <div class="input-group">
                <i class="fas fa-envelope"></i>
                <input type="email" name="email" id="email" placeholder="Enter your email" required>
                <label for="email">Email</label>
            </div>
            <input type="submit" class="btn" value="Send Recovery Link" name="recover">
        </form>
    </div>
</body>
</html>
