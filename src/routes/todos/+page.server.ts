
import { redirect, fail } from "@sveltejs/kit";
import { db } from "#lib/mongo.server.ts";
import { ObjectId } from "mongodb";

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
            done: todo.done,
            createdAt: todo.createdAt.toISOString()
        }))
    };
}

export const actions = {
    //create new task
    create: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, "/");
        }
        const formData = await request.formData();
        const text = formData.get("text");

        if (typeof text !== "string" || text.trim() === "") {
            return fail(400, { message: "Task must be text and cannot be empty." });
        }

        const todo = await db.collection("todos").insertOne({
            userId: locals.user.id,
            text: text.trim(),
            done: false,
            createdAt: new Date()
        });

        return { success: true };
    },
    //complete current task
    complete: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, "/");
        }

        const formData = await request.formData();
        const todoId = formData.get("todoId");

        if (typeof todoId !== "string" || !ObjectId.isValid(todoId)) {
            return fail(400, { message: "Invalid to-do ID." });
        }

        const result = await db.collection("todos").updateOne(
            {
                _id: new ObjectId(todoId),
                userId: locals.user.id,
                done: false
            },
            {
                $set: { done: true }
            }
        );

        if (result.matchedCount === 0) {
            return fail(404, { message: "Task not found." });
        }

        return { success: true };
    }
};
