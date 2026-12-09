
import { redirect } from "@sveltejs/kit";
import { db } from "#lib/mongo.server.ts";

export async function load({ locals }) {
    if (!locals.user) {
        redirect(303, "/");
    }
    const todos = await db.collection("todos")
        .find({ userId: locals.user.id, done: true })
        .sort({ createdAt: -1 })
        .toArray();
    const categories = await db.collection("categories")
        .find({ userId: locals.user.id })
        .sort({ name: 1 })
        .toArray();
    return {
        userName: locals.user.name,
        categories: categories.map((category) => ({
            id: category._id.toString(),
            name: category.name
        })),
        todos: todos.map((todo) => ({
            id: todo._id.toString(),
            text: todo.text,
            done: todo.done,
            createdAt: todo.createdAt.toISOString()
        }))
    };
}
