
import { redirect, error, fail } from "@sveltejs/kit";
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
            done: false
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

export const actions = {
    create: async ({ request, locals, params }) => { //create a new task
        if (!locals.user) {
            redirect(303, "/");
        }

        if (!ObjectId.isValid(params.category)) {
            return fail(404, { message: "Category not found." });
        }

        const categoryId = new ObjectId(params.category);
        const category = await db.collection("categories").findOne({
            _id: categoryId,
            userId: locals.user.id
        });

        if (!category) {
            return fail(404, { message: "Category not found." });
        }

        const formData = await request.formData();
        const text = formData.get("text");

        if (typeof text !== "string" || !text.trim()) {
            return fail(400, { message: "Enter a task." });
        }

        await db.collection("todos").insertOne({
            userId: locals.user.id,
            text: text.trim(),
            done: false,
            categoryId: categoryId,
            createdAt: new Date()
        });

        return { success: true };
    },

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
