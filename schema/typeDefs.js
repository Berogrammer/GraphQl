const { gql } = require("apollo-server-express");

module.exports = gql`

  type User {
    id: ID
    name: String
    email: String
    todos: [Todo]
  }

  type Todo {
    id: ID
    title: String
    user: User
  }

  type Query {
    getUsers: [User]
    getUser(id: ID): User
    getTodos: [Todo]
    getTodo(id: ID): Todo
    getTodosByUser(userId: ID): [Todo]
  }

  type Mutation {
    register(name: String, email: String, password: String): String
    login(email: String, password: String): String

    addTodo(title: String): Todo
    updateTodo(id: ID, title: String): Todo
    deleteTodo(id: ID): String
  }
`;