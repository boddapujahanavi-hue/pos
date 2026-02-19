## Available Scripts

In the project directory, you can run:

### in backend
# open new terminal
cd backend
npm install

# open new second terminal
cd frontend
npm install

# go to first terminal
npm start

# go to second terminal
npm start

npm run build // live

# cmd codes
<!-- login to mysql -->
mysql -u root -p
<!-- enter password Batch@12 -->

<!-- to view users -->
SELECT user, host FROM mysql.user;

<!-- to view databases -->
show batabases;

<!-- to create db -->
CREATE DATABASE pos;

<!-- to use that db -->
USE pos;

<!-- to view tables -->
show tables;

<!-- to create a hash pwd in vscode powershall of backend -->
node -e "const bcrypt=require('bcrypt'); bcrypt.hash('admin123',10).then(h=>console.log(h)).catch(e=>console.error(e))"

<!-- paste in cmd after getting password hashcode -->
UPDATE pos.users
SET password = '$2b$10$...your_hash_here...'
WHERE email = 'admin@pos.com';

<!-- login credentials -->
super admin= 'admin@pos.com', 'admin123'
admin =
posadmin@gmail.com
posAdmin@123

cashier=
bcash@gmail.com
Cash@1234


aruna@admin.com
Aruna@123

git clone "url"

git add .
git commit -m "mesg"
git push

git pull