//  Normalization & getting started with postgreSQL

// --- Data Anomalies & their type in DBMS ---

// Data anomalies : Data anomalies are problems that occur in a database when data is not properly organized.

/** Data anomalies can lead to:
 * - Data inconsistency
- Data duplication
- Unintended data loss
- Difficulty inserting, updating, or deleting records
 * 
 * 
 * 
 * 
 * */

/** There are 3 main types of anomalies
 *
 * 1. Update anomaly : An update anomaly occurs when the same information is stored in multiple rows, and updating that information requires changing multiple records.
 *
 * 2. Delete Anomiles : A delete anomaly occurs when deleting one record unintentionally removes other important information from the database.
 *
 * 3. Insert Anomalies : An insert anomaly occurs when we cannot insert certain information into a database without inserting some unrelated information.
 *
 */

// Database Normalization : Normalization is the process of organizing database tables to reduce data redundancy and improve data integrity.

/** Database normalization is the process of organizing data into multiple related tables to:
 * 1. Reduce data redundancy (unnecessary data duplication).
 * 2.Prevent data anomalies (insert, update, and delete anomalies).
 * 3. Improve data consistency.
 * 4.Maintain data integrity
 *
 */

// Functional dependency : Functional dependency is a relationship between two attributes (columns) in which one attribute uniquely determines another attribute.

// Partial dependency : Partial dependency occurs when a non-key attribute depends on only a part of a composite primary key instead of the entire composite key

//  Normal forms : Normal forms are a set of rules used in database normalization.

/** Normal froms
 *
 * 1NF (First Normal From) : atomic value, unique column names ,positional dependency of data , column should contain  data that are of the same typre, determine primary key
 *
 * 2NF (Second Normal From) :  Must be first normal from, No non-key attribute should depend on part of a candidate key, don't partial dependency
 *
 * 3NF (Third Normal From) : Must be in Second normal from , must not contain transitive dependency
 *
 * BCNF (Boyce-Codd Normal from) :
 *
 * 4NF (Forth Normar from) :
 *
 * 5NF (Fifth Normal from) :
 *
 */

// Lossy Decomposition : Lossy decomposition occurs when we divide a table into smaller tables, but joining those tables does not reproduce the original table correctly.

// Lossless Decomposition : Lossless decomposition occurs when we divide a table into smaller tables and can reconstruct the original table without losing any information.

// Transitive dependency : Transitive dependency occurs when a non-key attribute depends on another non-key attribute rather than directly depending on the primary key.

// -- Resolving many-to-many Relationship --

// Bridge table / Junction table : A bridge table (also called a junction table or associative table) is an intermediate table used to resolve a many-to-many relationship between two tables



// PostgreSQL :

// RDBMS : Relational Database Managemant System.

// postgreSQL Clear command : \! cls

//  how mouch database check command : \l

// when you see nice way to postgres, command : \conninfo

// check table in the postgresql command: \dt

// create table : create table users (id serial primary key , name varchar(50))

//  check user in postgresql command : \du

// when you see all command of postgresql command : \?


// check postgresql version : select version();

// check current data : select current_date();



// switch database in postgresql : \c template1