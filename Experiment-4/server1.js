const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");
const app = express();
const schema = buildSchema(`
  type Student {
    id: Int
    name: String
    age: Int
    course: String
  }
  type Query {
    hello: String
    getStudents: [Student]
    getStudent(id: Int!): Student
  }
`);
// Records
const students = [
  { id: 1, name: "Rahul", age: 21, course: "B.Tech" },
  { id: 2, name: "Priya", age: 20, course: "B.Tech" },
  { id: 3, name: "Aman", age: 22, course: "BCA" }
];
const root = {
  hello: () => "Hello from GraphQL API!",

  getStudents: () => students,

  getStudent: ({ id }) =>
    students.find(student => student.id === id)
};
app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
  })
);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});