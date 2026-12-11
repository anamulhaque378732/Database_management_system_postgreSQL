// SQL basics

// SQL --> Structured Query Language : SQL is a standard language used to communicate with relational database management systems (RDBMS).

// SQL is a declarative language

// SQl commands

/** SQL commands
 *
 * 1. DDL --> Data definition language
 *
 * Common commands Data definition language
 * 1.1 CREATE
 * 1.2 DROP
 * 1.3 ALTER
 * 1.4 TRUNCATE
 *
 * 2. DML --> Data Manipulation Language
 *
 * Common commands Data Manipulation Language
 * 2.1 INSERT
 * 2.2 UPDATE
 * 2.3 DELETE
 *
 *
 * 3. DQL --> Data query Language
 *
 * Common command Data query Language
 * 3.1 SELECT
 *
 * 4. DCL --> Data control Language
 *
 * Data control Language type
 * 4.1 GRANT
 * 4.2 REVOKE
 *
 *
 * 5. TCL --> Transaction Control Language
 *
 * Transaction Control Language type
 * 5.1 COMMIT
 * 5.2 ROLLBACK
 * 5.3 SAVEPOINT
 *
 *
 */

// GUI --> Graphical user interface

// 1.  pgAdmin4 gui

// 2. beekeeper studio gui

// SQL language

/** Why important data type
 * 1. Data accuracy
 * 2. Performance
 * 3. Memory Efficiency
 * 4. Clarity and Constraints
 * 5.
 * 6.
 *
 */

/** Data type of SQL
 *
 * 1. Numbers  --> SMALLINT, INTEGER, BIGINT, REAL(float4)
 *
 * 1.1 SMALLINT 2 bytes
 * 1.2 INTEGER 4 bytes
 * 1.3 BIGINT 8 bytes
 * 1.4 REAL(float4) 4 bytes
 * 1.5 DOUBLE PRECISION (float8) 8 bytes
 * 1.6 NUMERIC / DECIMAL (variable)
 * 1.7 SERIAL 4 bytes
 *
 *
 * 2. Boolean -->
 *
 *  2.1 true,
 *  2.2 false,
 *  2.3 null
 *
 * 3. Binary
 *
 *
 * 4. Date/Time -->
 *
 * 4.1 TIMETZ(time zone)
 * 4.2 TIMESTAMP(date + time),
 * 4.3 TIMESTAMPTZ (date + time + time zone),
 * 4.4 INTERVAL (3 days 4 hours)
 *
 *
 * 5. JSON
 *
 *
 * 6. Character (string) -->
 *
 * 6.1 CHAR --> length(n). Country code
 * 6.2 VARCHAR ---> length(n). VARCHAR(20)
 * 6.3 TEXT --> length unlimited
 *
 * 7. UUID (Universally unique identifier)
 *
 *
 * 8. Array
 *
 *
 * 9. XML
 *
 *
 *
 */

// ---- database

/**-- 
 * database creation and deletion
 * 
 * -- create a database
 * create database school;

*--delete (drop) a database

* drop database schools;
*
* -- create table
* CREATE TABLE table_name (
* c1 data type,
* c2 data type,
* c3 data type,
* c4 data type,
* c5 data type,
* c6 data type
* )
* 
* -- Delete a table

* drop table students
* 
* - drop + recreate if already exists  (save way)
* 
* drop table if exists students;
* 
* 
* 
* 
*/

// Column Constraints

/* 
CREATE TABLE example(
id SERIAL PRIMARY KEY, // Don't null and alwaays unique
name VARCHAR(50) NOT NULL, // don't this value null
email VARCHAR(50) UNIQUE, // don't allow duplicate value
status VARCHAR(20) DEFAULT "active" // Default value
age INT CHECK (age>=18) // Check value


)

CREATE TABLE orders (
order_id SERIAL PRIMARY KEY<
product_id INTEGER REFERENCES product(product_id) // Foreign key

)


*/

/**  create table another way
 
create table students (
   id serial,
   username varchar(30) not null,
   email varchar(50),
   age smallint check (age >= 18),
   isActive boolean default true,
     
   -- primary key(id),
  
   primary key(username, email),
   -- unique(username),
   unique(username, email)
   
  
);

 */

// single row insert

/*
INSERT INTO example(id , name , age)
VALUES(1,"anamul",5)
*/

// Multiple row insert --> Bulk insert

/** 
 INSERT INTO example(id , name , age)
VALUES
     (1,"anamul",5),
      (1,"ana",5) ,
      (1,"anal",50) ,
      (1,"al",25);
 */

// insert without column list

/** 
 INSERT INTO example(id , name , age)
 VALUES
     (1,"anamul",5);
   

 */
