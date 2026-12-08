//DBMS --> Database managemant system

// --- Data and Information ---

//Databse: A database is an organized collection of data that allows us to store, manage, retrieve, update, and delete information easily.

// Data: Data is a collection of raw facts, figures, or information that can be stored, processed, and used to get meaningful results. (image, video, audio, text)

// Information:(processesd and organized data) --> Information is processed and organized data that has meaning and helps us understand something or make decisions

// ---- Why file systems fail ---

/** Limitations or Drawbacks  of file system
 *
 * 1. Data Redundancy (duplicate data): Data redundancy means storing the same data multiple times in different files or locations
 *
 * 2. Data Inconsistency (): Data inconsistency occurs when the same data has different values in different files or locations
 *
 * 3. Data Isolation () : Data isolation means data is stored in different files and formats, making it difficult to access and combine related information
 *
 * 4. Difficult data acccess (): Difficult data access means retrieving specific information from files is complicated and often requires writing new programs
 *
 * 5. Security problem (): Security problems occur when it is difficult to control who can access, read, update, or delete specific data
 *
 * 6. Integrity problems () : Integrity problems occur when it is difficult to maintain the accuracy, validity, and correctness of stored data
 *
 * 7. Concurrent Access Problems ():Concurrent access problems occur when multiple users try to access or modify the same data at the same time, potentially causing incorrect results.
 *
 **/

// Popular database

/**
 *
 * 1.  Relational database (MySQL,POSTGRESQL, SQLITE ,SQL SERVER).
 * 2. Documnet type database (MONGODB, DYNAMODB)
 * 3. Key-value based (REDIS)
 */

// ---  Type of database Models

/** Databse model :A Database Model defines how data is organized, stored, connected, and accessed in a database.
 *
 * 1. Hierarchial model: A Hierarchical Database Model is a database model where data is organized in a tree-like structure. It uses parent-child relationships to organize data
 *
 * 1.0 Advatages : (1. Simple structure, 2. Easy to understand. , 3. Efficient for one-to-many relationships )
 *
 * 1.0 Disadvantages : (1. Difficult to handle many-to-many relationships, 2. Changing the structure can be complicated, 3.Data access can be less flexible )
 *
 *
 * 2. Network model: A Network Database Model is a database model where data is organized using records and links. It allows one record to have multiple parent and child relationships.
 * 
 * 2.0 Advantages : (1. Supports complex relationships. 2. More flexible than the hierarchical model. 3. Supports many-to-many relationships.)
 *
 * 2.0 Disadvantages: (1. More complicated structure.2. Difficult to design and maintain. 3. Requires knowledge of relationships and navigation paths)
 *
 *
 * 3. Relational model  : A Relational Database Model is a database model where data is stored in tables consisting of rows and columns. Different tables can be connected using keys
 *
 *
 * 3.0 Advantages : (1. Easy to organize and manage data. 2. Supports SQL queries. 3. Maintains data integrity using constraints. 4. Supports relationships between tables. 5. Supports transactions)
 *
 * 3.0 Disadvantages : (1. Complex joins can affect performance. 2. Fixed schemas can make frequent structural changes harder. 3. Scaling across multiple servers can require additional planning)
 *
 * 4. Documnet model  : A Document Database is a type of NoSQL database that stores data in document formats, usually JSON-like structures
 *
 * 4.0 Advantages : (1. Flexible data structure. 2. Supports nested objects and arrays. 3. Easy to work with JSON-like data. 4. Suitable for applications with changing data structures.)
 * 4.0 Disadvantages : (1. Data duplication may occur. 2. Complex relationships can be harder to manage. 3. Maintaining consistency across duplicated documents requires care)
 *
 *
 * 5. Key-value model  : A Key-Value Database is a type of NoSQL database that stores data as pairs of keys and values
 *
 * 5.0 Advantages: (
  - Very fast data retrieval by key.  
  - Simple data structure. 
  - Suitable for caching and session managemen )
 *
 * 5.0 Disadvantages: (
- Limited querying by value or complex conditions.
- Relationships are not naturally supported.
- Not suitable for every type of application )
 * 
 * 6. Graph Dtabase model :   A Graph Database stores data as nodes and edges. Nodes represent entities, and edges represent relationships between those entities
 * 
 * 6.0 Advantages: (
- Excellent for highly connected data.
- Efficient relationship traversal.
- Useful for recommendation systems and social networks )
 * 
6.0 Disadvantages: (
- Requires learning graph concepts and query languages.
- May be unnecessary for simple applications.
- Some reporting and traditional tabular operations may be less straightforward )
* 
* 7. Column-Family Database (Wide-Column Database) model :A Column-Family Database is a type of NoSQL database that organizes data into rows and groups related columns into column families
* 
* 7.0 Advantages:(
- Handles large amounts of data.
- Suitable for distributed systems.
- Supports high-volume read and write operations. )

* Disadvantages: (
- More complex data modeling.
- Not ideal for every type of query.
- Requires careful planning of data access patterns )
* 
*/

// ---  Anatomy of table / Relation : ---

// Anatomy of relational table :  In a relational database, data is stored in tables. A table consists of rows and columns, and each table represents a particular entity, such as Students, Employees, Products, or Events

/*** Anatomy of relational table :
 * 1. Column (Attribute) : A column is a vertical structure in a table that represents a particular property or attribute of an entity. (loke as id , name, age, city)
 * 
 * 1.0 Important points: (
- A column has a name.
- A column has a data type.
- Every value in a column represents the same kind of attribute.)
 *
 * 2. Row (Tuple or Record) : A row is a horizontal collection of related values that represents a single record in a table
 *
 * 3. Cell (Field Value): A cell is the intersection of a row and a column. It contains a single data value.
 *
 * 4. Attribute : An attribute is a property or characteristic of an entity that we want to store in a database.
 * 
 * 5. Domain (Constraint) : A domain is the set of valid values that a particular column can contain.
 *
 * 6. Primary Key (PK): (A Primary Key is a column or combination of columns that uniquely identifies each row in a table.)
 * 
 * 7.  Foreign Key (FK) : A Foreign Key is a column or combination of columns that references a primary key or another unique key in another table (or the same table).
 * 
 * 8. NULL Value : NULL represents a missing, unknown, or unavailable value in a database
 * 
 * 9. Schema : A database schema is the logical structure or design of a database. It defines tables, columns, data types, relationships, and constraints.
 * 
 * Cardinality : Number of  Rows
 *  Degress : Collections of columns (number of columns)
 * 
 */

// --- Keys in database ---

/**  Keys : A Key in a database is an attribute (column) or a combination of attributes used to identify records uniquely or establish relationships between table
 *
 * 1. Super key : A Super Key is an attribute or a combination of attributes that can uniquely identify each record in a table. (user_id, user_id + Name, name + email)
 *
 * 2. Candidate key : A Candidate Key is a minimal Super Key that uniquely identifies each record in a table (Minimal super key)
 *
 * 3. Primary key : A Primary Key is a Candidate Key selected to uniquely identify each record in a table.
 * 3.0 (1. It must contain unique values. 2. It cannot contain NULL values. 3. A table can have only one Primary Key constraint. 4. It can consist of one or multiple columns.)
 *
 * 4. Alternate key : An Alternate Key is a Candidate Key that is not selected as the Primary Key.
 * 3.0 (1. Alternate Keys are also Candidate Keys. 2. They are unique. 3.They are not selected as the Primary Key.)
 *
 * 5. Composite Key : A Composite Key is a key that consists of two or more columns combined to uniquely identify a record in a table.
 * 5.0 (Contains two or more columns. 2.The combination must uniquely identify a record.
Individual columns do not need to be unique.)
 *
 * 6. Simple key : A Simple Key is a key that consists of only one attribute or column to identify a record uniquely.
 *
 * 7. Foreign key : A Foreign Key is an attribute or combination of attributes in one table that references a Candidate Key (commonly the Primary Key) in another table.
 * 
 * 7.0 Important points : (
 1.A Foreign Key establishes relationships between tables.
 2. It helps maintain referential integrity.
 3. A Foreign Key can contain duplicate values. 
 4. A Foreign Key can contain NULL values unless restricted by NOT NULL.
 5. A table can have multiple Foreign Keys.)
 * 
 * 
 * 
 */

//  ---- The databse design process , step by step --

// SDLC --> (Software development life cycle):SDLC (Software Development Life Cycle) is a systematic process used to plan, design, develop, test, deploy, and maintain software applications.

//  Life cycle process( Planning --> Analysis --> System Design --> Building --> Testing --> Deployment --> Maintenance)

/** Phases of SDLC
 * 1. Planning : Decide the project goals, scope, budget, resources, and timeline.
 *
 * 2. Requirement Analysis : Collect and understand what users and stakeholders need from the software.
 *
 * 3. System Design : Design the system architecture, database, UI, and overall structure.
 *
 * 4. Development : Developers write code and build the application.
 *
 * 5. Testing : Test the application to identify bugs and verify that requirements are met.
 *
 * 6. Deployment : Release the application to the production environment for users.
 *
 * 7. Maintenance : Fix bugs, improve performance, add features, and update the application
 *
 */

// ---   Database design process --

// database design : Database Design is the process of organizing data, defining tables, columns, relationships, and constraints to create an efficient and reliable database.

/** Database design workflow:
 * 1. Requirement Collection and Analysis : Understand what data the application needs and what users expect.
 *
 * 2. Conceptual Database Design : Identify entities, attributes, and relationships. Create an ER Diagram.
 *
 * 3. Logical Database Design : Convert the conceptual design into tables, columns, Primary Keys, and Foreign Keys.
 *
 * 4. Normalization : Organize tables to reduce unnecessary data duplication and prevent modification anomalies.
 *
 * 5. Physical Database Design : Decide how the database will be implemented in a particular DBMS, including data types, indexes, and storage-related decisions.
 *
 * 6. Implementation and Maintenance : Create tables, define constraints, insert data, test the database, and maintain
 *
 */

/**
 * 4 step to database design
 *
 * 1. Determining Entities
 * 2. Determaining Attributes
 * 3. Relationships among entities
 * 4. Resolveing many-to-many
 *
 *  */

/**
 * 1. Entity : An Entity is a real-world object, person, place, or thing about which we want to store information in a database.
 * 
 * 2. Attribute : An Attribute is a property or characteristic of an entity
 * 
 * 3. Relationship: A Relationship describes how two or more entities are associated with each other.
 * 
 * /

// Relationship Cardinality : Cardinality describes the number of instances of one entity that can be associated with instances of another entity through a relationship


/** Relationship Cardinality
 *
 * 1. One-to-one : A One-to-One Relationship occurs when one record in the first table is associated with at most one record in the second table, and vice versa.
 * 2. One-to-many : A One-to-Many Relationship occurs when one record in the first table can be associated with multiple records in the second table, but each record in the second table is associated with only one record in the first table.
 * 3. Many-to-one : 
 * 4. Many-to-many : A Many-to-Many Relationship occurs when multiple records in the first table can be associated with multiple records in the second table. 
 *
 *
 */

// Relationship Cardinality  signs :

// Entity Relationship diagram : An Entity Relationship Diagram (ERD) is a visual representation of entities, their attributes, and the relationships between those entities in a database.

 
