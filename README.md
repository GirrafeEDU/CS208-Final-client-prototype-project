 # CS208 Full Stack Final Project - Donut Shop application

* Name: Zeke Bohner
* GitHub: https://github.com/GirrafeEDU/
* Term: Fall 2026

## Project Description

This is a full-stack application for CS208, built with Node.js. It’s a Web application for a
fake local donut shop called Downtown Donutes, which allows the user to view four pages:
A landing page with general information, an about page, the company’s menu, and a comments/reviews
page. It was built using Express for the backend and MariaDB(MySQL) for the database which holds
user reviews.

## Database setup

In order to run the website, you first need to set up the database by running install_db.sh. This will install MariaDB and start running the server.
```bash
./setup_scripts/install_db.sh
```
The default password is 12345.
Answer the following when the script asks:

* Switch to unix_socket authentication [Y/n] n
* Change the root password? [Y/n] Y
  * Set the password to 12345
* Remove anonymous users? [Y/n] Y
* Disallow root login remotely? [Y/n] Y
* Remove test database and access to it? [Y/n] Y
* Reload privilege tables now? [Y/n] Y

To make sure the database is running:
```bash
sudo service mariadb status
```

Create the initial tables and make sure that they were created properly:
```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```
```bash
mysql -u root -p -e 'show databases;.'
```

create_demo_table.sql contains information relevant to the created table and its fields.
```
The database only needs to be set up the first time.

## Node.JS setup

Start by running the following to set up Node.js.
```bash
npm install
npm start
```
## Access the Application

The website should now be up and running.

On Codespaces, you can access the application by forwarding port 3000. Open the
forwarded port in your browser to view the application.

## Design Decisions

### Mobile Styling and Responsive Design

In the email provided, the client stated that mobile-friendliness was a top priority.
As such, I made sure to include clamp(), @media, auto-fit, and minmax() to create flexible layouts. Once I had
made sure everything was working the way I wanted it to look on desktop, I went back and updated my code to be more responsive.
On smaller screens, tested by decreasing the size of the window.

### Landing page layout

The landing page drew inspiration from other coffee and donut shops, most notably Starbucks and Duck Donuts. However, they did something
that I felt wouldn’t fit with the personality of Downton Donuts. In the brief, they stated they wanted a cozy and modern feel, so I took inspiration from the layouts of both pre-mentioned brands. However, the immediate commercialization that those brands had felt off-putting to Downtown Donut’s welcoming brand. The client stated they wanted to better connect with their customers, so I decided to place the company values before any commercial products.

###  Embedded Menu with accessibility option

For the menu page, I chose to embed the PDF using an Iframe, to maintain consistency with the brand’s already existing menu. While this worked, it led to an inability to access the hyperlinks to mobile ordering services. Added the links about the menu to account for this, while also creating the option to open the PDF in another tab, as Iframes aren’t always the easiest to use on mobile devices.

## Edge Cases

### Unreachable API

In the event the API is unreachable when the user tries to submit a comment, a message will appear in an error box telling them that their comment was unable to be added.

### Whitespace Submission

The user will see an error box appear if they try to send a comment with whitespace, telling them to add content. O
The HTML has the required tag for both the name and comment boxes. Furthermore, both the client-side and server JavaScript check for whitespace submissions. While the client calls .trim() and fills the error box with a message telling the client to add content, the server does the same, including .trim() and multiple special characters.

### Extremely Long Input

The user will see an error box appear if they try to send a message larger than 500 characters.
Both client-side (HTML and JavaScript) checks for any submissions over 500 characters and denies them. In the event that the client side is messed with, server-side validation also checks the string’s size and throws an error if it’s larger than 500 characters.

### Rapidly clicking submit

If the user tries to create multiple comments by quickly clicking, nothing will happen after the first submit button click.
In order to prevent duplicate submissions, clicking the button disables it, and it becomes re-enabled in the finally block after the rest of the submission code runs. Prior to running any code after the button has been clicked, it checks if it has been disabled and returns if it is currently disabled.

## Challenges and Learnings

### XSS.
 When initially creating the server-side validation, I struggled with preventing XSS. I originally was using .innerHTML for rendering comments to the page, but came across the issue that you could directly add code this way using carrots. While I had sanitization for certain whitespace characters, I wanted the client to be able to still type a heart emoticon <3. As such, I ended up shifting to using
.innerText to avoid having to sanitize all carrots.
### Responsive design.
 While I initially had a .flexible class and used grids to divide my landing, at first I didn’t design them in a mobile-friendly way. Eventually I went back and added media queries in various spots across the code, but didn’t fully implement them, so it still didn’t work as I envisioned. Eventually I looked back over the class ZyBooks to review the mobile web development section, where I rediscovered viewport units and clamp() to implement.

## Works Cited

### Textbook

* McCown, Frank. CS 208: Introduction to Full Stack Web Development.
zyBooks, February 2026 release. ISBN: 979-8-203-27945-3.
Source

### Images

* Pink Donut — Adobe Stock. Image ID: 195066857.
Source
* Croissant — Pixabay. Image ID: 18987.
Source
* Latte — Pexels. Image ID: 997670.
Source
* Black Coffee — Public Domain Pictures.
Source
* Community stock image — Rawpixel. Image ID: k-181-chim-5117.
Source
* Various Donuts — Vera Kratochvil. Public Domain Pictures.
Source
* Wooden Table Interior — Pexels. Image ID: 143642.
Source
* Shared Coffee — Rawpixel. Image ID: k-93-rung-3501.
Source
* Donuts — Public Domain Pictures.
Source

### Typography

* Italianno Regular — Google Fonts.
Source
* Montserrat Regular — Google Fonts.
Source

### Artistic References

Preexisting websites inspiration was drawn from

* Starbucks — Starbucks Coffee Company.
Source
* Duck Donuts — Duck Donuts.
Source