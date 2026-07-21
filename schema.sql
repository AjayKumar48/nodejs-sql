CREATE TABLE user(
    id varchar(500) primary key,
    username varchar(20) unique,
    email varchar(50) unique not null,
    password varchar(50) not null
);