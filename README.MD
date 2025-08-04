# 🧙‍♂️ Hogwarts API - Fastify

A simple and fun API built with Fastify that returns information about the houses and wizards from the Harry Potter universe. Perfect for learning purposes, demos, or small front-end projects that need quick mock data.

## Technologies
- Node.js
- Fastify
- TypeScript (partially typed)

## API Endpoints

```js
GET /houses
```
Returns a list of all Hogwarts houses, including name, founder, and symbolic animal.

```js
{
  "houses": [
    {
      "id": 2,
      "name": "Slytherin",
      "founder": "Salazar Slytherin",
      "animal": "Snake"
    },
    ...
  ]
}
```
---
</br>

```js
GET /wizards
```
Returns a list of wizards along with their respective houses.

```js
{
  "wizards": [
    {
      "id": 1,
      "name": "Tom Riddle",
      "house": "Slytherin"
    },
    ...
  ]
}
```
---

</br>

```js
GET /wizards/:id
```
Fetch a specific wizard by their id. Example: ```GET /wizards/2```

```js
{
  "wizard": {
    "id": 2,
    "name": "Luna Lovegood",
    "house": "Ravenclaw"
  }
}
```
if the wizard if not found:
```js
{
  "message": "Wizard Not Found"
}
```
---

## How to Run This Project
1. Clone this repository:
```bash
git clone https://github.com/polibozzano/webapi-fastify-node-hogwarts.git
cd webapi-fastify-node-hogwarts
```
2. Install dependencies:

```bash
npm install
```
3. Start the server:
```bash
node src/index.js
```
The server will be running at http://localhost:3333

---

### Use Cases

- Front-end projects consuming mock API data
- Practice with RESTful APIs using Fastify
- Experimenting with CORS and basic route handling
- Educational backend setup for students and beginners

---

### License
This project is licensed under the MIT License. Feel free to use, modify, and share it!