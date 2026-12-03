# CS208 Full Stack Final Project

## Documentation

- Running the example project is documented [here](docs/example_project.md)
- An example README is provided [here](docs/README_example.md)

## Database setup
In order to run the website you first need to set up the database by running `install_db.sh`. This will install MariaDB and start running the server.

```bash
./setup_scripts/install_db.sh
```

The default password is 12345.
Answer the following when the script asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

To make sure the database is running:


```bash
sudo service mariadb status
```
Create the inital tables and make sure that they were created properly:
```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql

```bash
mysql -u root -p -e 'show databases;'
```
create_demo_table.sql contains information relevant to the created table and it's fields.

## Node.JS setup
start by running the following to set up Node.js
```bash
npm install
npm start
```
