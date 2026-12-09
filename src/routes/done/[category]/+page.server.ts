
import { redirect, error } from "@sveltejs/kit";
import { db } from "#lib/mongo.server.ts";
import { ObjectId } from "mongodb";

export async function load({ locals, params }) {
    if (!locals.user) {
        redirect(303, "/");
    }
    if (!ObjectId.isValid(params.category)) {
        error(404, "Category not found");
    }
    const categoryId = new ObjectId(params.category);
    const category = await db.collection("categories").findOne({
        _id: categoryId,
        userId: locals.user.id
    });

    if (!category) {
        error(404, "Category not found");
    }
    const todos = await db.collection("todos")
        .find({
            userId: locals.user.id,
            categoryId: categoryId,
            done: true
        })
        .sort({ createdAt: -1 })
        .toArray();

    return {
        userName: locals.user.name,
        category: {
            id: category._id.toString(),
            name: category.name
        },
        todos: todos.map((todo) => ({
            id: todo._id.toString(),
            text: todo.text,
            done: todo.done,
            createdAt: todo.createdAt.toISOString()
        }))
    };
}
