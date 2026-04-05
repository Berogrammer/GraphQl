const User = require("../models/User");
const Todo = require("../models/Todo");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {
    Query: {
        getUsers: async () => {
            return await User.find();
        },

        getUser: async (_, { id }) => {
            return await User.findById(id);
        },

        getTodos: async () => {
            return await Todo.find();
        },

        getTodo: async (_, { id }) => {
            return await Todo.findById(id);
        },

        getTodosByUser: async (_, { userId }) => {
            return await Todo.find({ userId });
        }
    },

    Mutation: {
        register: async (_, { name, email, password }) => {
            const hashed = await bcrypt.hash(password, 10);

            const user = await User.create({
                name,
                email,
                password: hashed
            });

            return jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        },

        login: async (_, { email, password }) => {
            const user = await User.findOne({ email });
            if (!user) throw new Error("User not found");

            const valid = await bcrypt.compare(password, user.password);
            if (!valid) throw new Error("Wrong password");

            return jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        },

        addTodo: async (_, { title }, context) => {
            if (!context.user) throw new Error("Unauthorized");

            return await Todo.create({
                title,
                userId: context.user.id
            });
        },

        updateTodo: async (_, { id, title }) => {
            return await Todo.findByIdAndUpdate(
                id,
                { title },
                { new: true }
            );
        },

        deleteTodo: async (_, { id }) => {
            await Todo.findByIdAndDelete(id);
            return "Deleted";
        }
    },

    User: {
        todos: async (parent) => {
            return await Todo.find({ userId: parent.id });
        }
    },

    Todo: {
        user: async (parent) => {
            return await User.findById(parent.userId);
        }
    }
};