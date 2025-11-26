# Database Design

## Conceptual Data Model (CDM)

![MCD](./assets/mcd.png)

## Logical Data Model (LDM)

COFFEES(
    coffee_ref,
    coffee_name,
    image,
    price,
    availability,
    #attribute_id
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

COFFEES_HAS_COUNTRIES(
    #coffee_ref,
    #country_id
  )

![LDM](./assets/mld.png)

## Physical Data Model (PDM)
