# Database Design

## Conceptual Data Model (CDM)

![MCD](./assets/mcd.png)

## Logical Data Model (LDM)

COFFEES(
    coffee_ref,
    coffee_name,
    description,
    image,
    price,
    availability,
    #COFFEES_ATTRIBUTES(attribute_id)
  )

COFFEE_ATTRIBUTES(
    attribute_id,
    coffee_intensity,
    coffee_tasting_notes
  )

COUNTRIES(
    country_id,
    name
  )

COFFEES_HAVE_COUNTRIES(
    #COFFEES(coffee_ref),
    #COUNTRIES(country_id)
  )

![LDM](./assets/mld.png)

## Physical Data Model (PDM)

```sql
DROP TABLE IF EXISTS countries;
DROP TABLE IF EXISTS coffees;
DROP TABLE IF EXISTS coffee_attributes;
DROP TABLE IF EXISTS coffees_have_countries;

CREATE TABLE IF NOT EXISTS countries (
    country_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS coffee_attributes (
    attribute_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    coffee_intensity VARCHAR(50),
    coffee_tasting_notes VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS coffees (
    coffee_ref INT NOT NULL PRIMARY KEY,
    coffee_name VARCHAR(128) NOT NULL,
    description TEXT,
    image VARCHAR(128),
    price DECIMAL(4,2),
    availability BOOLEAN DEFAULT FALSE,
    attributes_id INT REFERENCES coffee_attributes(attribute_id)
);

CREATE TABLE IF NOT EXISTS coffees_have_countries (
    coffee_ref INT REFERENCES coffees(coffee_ref),
    country_id INT REFERENCES countries(country_id),
    PRIMARY KEY (coffee_ref, country_id)
);
```
