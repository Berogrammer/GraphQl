require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./schema/typeDefs");
const resolvers = require("./resolvers");
const auth = require("./utils/auth");

async function start() {
  const app = express();

  await mongoose.connect(process.env.MONGO_URI);
  console.log("DB connected");

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      const token = req.headers.authorization || "";
      const user = auth(token);
      return { user };
    }
  });

  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
  });
}

start();