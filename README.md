# Budget and benefits managment

## files structure

```
├── db
│   ├── mongo.db.js
│   └── supabase.db.js
├── repositories
│   ├── benefits.repo.js
│   ├── budgets.repo.js
│   └── transactions.repo.js
├── routes
│   ├── benefits.routes.js
│   └── budgets&transactions.routes.js
├── services
│   ├── benefits.service.js
│   ├── budgets.service.js
│   └── transactions.service.js
├── Dockerfile
├── README.md
├── app.js
├── docker-compose.yml
├── middleware.js
├── package-lock.json
├── package.json
```

## Endpoints

### Benefits routes

- POST /soldiers/:soldierId/benefits
- GET /soldiers/:soldierId/benefits
- PATCH /soldiers/:soldierId/benefits

### Budget&Transactions routes

- POST /budget
- POST /budaget/:id/spend
- GET /budget
- GET /budget/:id/transactions

## Explanation of database selection

### Benefits

Benefit's entity is an entity consisting of a nested and complex object, so the natural choice was MongoDB because it consists of documents and allows for greater flexibility,and in addition, the entity does not depend on another entity.

### Budget&Transactions

The budget and transaction entities are dependent on each other, so we want them to have a live relationship so that it is not possible to create a transaction from a budget that does not exist. In addition, they are fairly simple entities, so choosing Supabase, which is SQL-based and relational, seems better because it allows you to create a live relationship using a foreign key and create more rigid data.

## Running program

open terminal and run the following commands:

- git clone https://github.com/avi-rapaport/Budget-and-benefits-management.git
- cd Budget and benefits management
- docker compose up --build

go to external client such as Postman and use this URL http://localhost:3000 .
