Color test:
$${\color{red}Color \space your \space \color{green}.md \space file \space \color{blue}in \space Github}$$

# What?

This is an api connected to an mariaDB database containing your own game liberary. This uses expressif to connect the javascript to the database. 
As of now the database must be local and stored on your pc. 

# How to run

To run this project you'll first need to configure the dbconnectors.js and make your database using mariaDB. 

### Start your mariadb server (follow the setup under is your havent already)
```bash
brew services start mariadb
```

### Download dependencies

``` bash
cd backend
npm install
```

### Start the api
```bash
cd backend
node app.js
```
There should be a message saying its on port 3000.

### Go to your localhost and try out your api
```
http://127.0.0.1:3000/add-game.html
```

# Setup:


### Change the user to your user in dbconnector.js

```js
const pool = mariadb.createPool({
     host: 'localhost', 
     user:'username', 
     password: 'your_password',
     connectionLimit: 5,
     database: "name_of_database"
});
```

### Make database

```sql
create name_of_database;
```

### Make table in a database


```sql
create table gamelib  ( id INT auto_increment primary key, name varchar(64) not null, platform varchar(50), genre varchar(20), developer varchar(50), release_date date, multiplayer boolean not null default false);
```



### Example database

```sql
INSERT INTO gamelib (name, platform, genre, developer, release_date, multiplayer) VALUES ('Arc Raiders', 'PC', 'Shooter', 'Embark Studios', NULL, true), ('CS2', 'PC', 'FPS', 'Valve', '2023-09-27', true), ('Euro Truck Simulator 2', 'PC', 'Simulation', 'SCS Software', '2012-10-18', true), ('The Finals', 'PC', 'FPS', 'Embark Studios', '2023-12-07', true), ('Trackmania', 'PC', 'Racing', 'Nadeo', '2020-07-01', true), ('Among Us', 'PC', 'Party', 'Innersloth', '2018-06-15', true), ('Apex Legends', 'PC', 'Battle Royale', 'Respawn Entertainment', '2019-02-04', true), ('Call of Duty MW2', 'PC', 'FPS', 'Infinity Ward', '2022-10-28', true), ('Cyberpunk 2077', 'PC', 'RPG', 'CD Projekt Red', '2020-12-10', false), ('A Dance of Fire and Ice', 'PC', 'Rhythm', '7th Beat Games', '2019-02-22', false), ('Fall Guys', 'PC', 'Platformer', 'Mediatonic', '2020-08-04', true), ('GTA 5', 'PC', 'Action', 'Rockstar Games', '2015-04-14', true), ('Horizon Zero Dawn PC', 'PC', 'Action RPG', 'Guerrilla Games', '2020-08-07', false);
```