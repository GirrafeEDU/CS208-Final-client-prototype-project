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

The website should now be up and running.


## Works Cited

### Images

- **Pink Donut** — Adobe Stock. Image ID: 195066857.
  [Source](https://as1.ftcdn.net/jpg/01/95/06/68/220_F_195066857_inJdqtQYjww5UPi1nkmuIgSKge8carI8.jpg)

- **Croissant** — Pixabay. Image ID: 18987.
  [Source](https://cdn.pixabay.com/photo/2012/02/29/12/17/bread-18987__180.jpg)

- **Latte** — Pexels. Image ID: 997670.
  [Source](https://images.pexels.com/photos/997670/pexels-photo-997670.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260)

- **Black Coffee** — Public Domain Pictures.
  [Source](https://www.publicdomainpictures.net/pictures/300000/velka/black-coffee-1561309250HIb.jpg)

- **Community stock image** — Rawpixel. Image ID: k-181-chim-5117.
  [Source](https://img.rawpixel.com/s3fs-private/rawpixel_images/website_content/k-181-chim-5117.jpg?w=800&dpr=1&fit=default&crop=default&q=65&vib=3&con=3&usm=15&bg=F4F4F3&ixlib=js-2.2.1&s=6ef73dda6c67f8d945420d063bf48855)

- **Various Donuts** — Vera Kratochvil. Public Domain Pictures.
  [Source](https://www.publicdomainpictures.net/pictures/270000/velka/various-donuts-15367481880FI.jpg)

- **Wooden Table Interior** — Pexels. Image ID: 143642.
  [Source](https://images.pexels.com/photos/143642/pexels-photo-143642.jpeg?cs=srgb&dl=wood-table-inside-143642.jpg&fm=jpg)

- **Shared Coffee** — Rawpixel. Image ID: k-93-rung-3501.
  [Source](https://img.rawpixel.com/s3fs-private/rawpixel_images/website_content/k-93-rung-3501.jpg?w=800&dpr=1&fit=default&crop=default&auto=format&fm=pjpg&q=75&vib=3&con=3&usm=15&bg=F4F4F3&ixlib=js-2.2.1&s=54c54144ac94a87924e43fa2bb6717da)

- **Donuts** — Public Domain Pictures.
  [Source](https://www.publicdomainpictures.net/pictures/570000/nahled/donuts-1704878395B6n.jpg)

### Typography

- **Italianno Regular** — Google Fonts.
  [Source](https://fonts.google.com/specimen/Italianno)

- **Montserrat Regular** — Google Fonts.
  [Source](https://fonts.google.com/specimen/Montserrat)

