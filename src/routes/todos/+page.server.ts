import { redirect } from "@sveltejs/kit";
import { db } from "#lib/mongo.server";

export async function load({ locals }) {
    if (!locals.user) {
        redirect(303, "/");
    }

    const todos = await db.collection("todos")
        .find({
            userId: locals.user.id,
            done: false
        })
        .sort({ createdAt: -1 })
        .toArray();

    return {
        todos: todos.map((todo) => ({
            id: todo._id.toString(),
            text: todo.text,
            createdAt: todo.createdAt.toISOString()
        }))
    };
}