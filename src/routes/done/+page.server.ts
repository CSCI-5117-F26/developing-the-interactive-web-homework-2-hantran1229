
import { redirect } from "@sveltejs/kit";
import { db } from "#lib/mongo.server.ts";

export async function load({ locals }) {
    if (!locals.user) {
        redirect(303, "/");
    }

    const todos = await db.collection("todos")
        .find({
            userId: locals.user.id,
            done: true
        })
        .sort({ createdAt: -1 })
        .toArray();

    return {
        todos: todos.map((todo) => ({
            id: todo._id.toString(),
            text: todo.text,
            done: todo.done,
            createdAt: todo.createdAt.toISOString()
        }))
    };
}
