
import { redirect, fail, error } from "@sveltejs/kit";
import { db } from "#lib/mongo.server.ts";
import { ObjectId } from "mongodb";

export async function load({ locals, params }) {
    if (!locals.user) {
        redirect(303, "/");
    }
    if (!ObjectId.isValid(params.id)) {
        error(404, "Task not found");
    }
    const todo = await db.collection("todos").findOne({
        _id: new ObjectId(params.id),
        userId: locals.user.id
    });
    if (!todo) {
        error(404, "Task not found");
    }
    return {
        todo: {
            id: todo._id.toString(),
            text: todo.text,
            done: todo.done,
            createdAt: todo.createdAt.toISOString()
        }
    };
}

export const actions = {
    save: async ({ request, locals, params }) => { //save changes to esit task
        if (!locals.user) {
            redirect(303, "/");
        }
        if (!ObjectId.isValid(params.id)) {
            return fail(404, { message: "Task not found." });
        }
        const formData = await request.formData();
        const text = formData.get("text");

        if (typeof text !== "string" || !text.trim()) {
            return fail(400, { message: "Task cannot be empty." });
        }
        const result = await db.collection("todos").updateOne(
            {
                _id: new ObjectId(params.id),
                userId: locals.user.id
            },
            {
                $set: { text: text.trim() }
            }
        );

        if (result.matchedCount === 0) {
            return fail(404, { message: "Task not found." });
        }
        return { success: true };
    },
    complete: async ({ locals, params }) => {
        if (!locals.user) {
            redirect(303, "/");
        }

        if (!ObjectId.isValid(params.id)) {
            return fail(404, { message: "Task not found." });
        }
        const result = await db.collection("todos").updateOne(
            {
                _id: new ObjectId(params.id),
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
        redirect(303, "/todos");
    },
    undone: async ({ locals, params }) => {
        if (!locals.user) {
            redirect(303, "/");
        }
        if (!ObjectId.isValid(params.id)) {
            return fail(404, { message: "Task not found." });
        }
        const result = await db.collection("todos").updateOne(
            {
                _id: new ObjectId(params.id),
                userId: locals.user.id,
                done: true
            },
            {
                $set: { done: false }
            }
        );

        if (result.matchedCount === 0) {
            return fail(404, { message: "Task not found." });
        }
        redirect(303, "/todos");
    }
};
