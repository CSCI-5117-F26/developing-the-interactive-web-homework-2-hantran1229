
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
    const categories = await db.collection("categories")
        .find({ userId: locals.user.id })
        .sort({ name: 1 })
        .toArray();
    return {
        todo: {
            id: todo._id.toString(),
            text: todo.text,
            done: todo.done,
            categoryId: todo.categoryId?.toString() ?? "",
            createdAt: todo.createdAt.toISOString(),
        },
        categories: categories.map(category => ({
            id: category._id.toString(),
            name: category.name
    }))
    };
}

export const actions = {
    save: async ({ request, locals, params }) => { //save changes to edit task and edit category
        if (!locals.user) {
            redirect(303, "/");
        }
        if (!ObjectId.isValid(params.id)) {
            return fail(404, { message: "Task not found." });
        }
        const formData = await request.formData();
        const text = formData.get("text");
        const currentCategory = formData.get("categoryId");

        if (typeof text !== "string" || !text.trim()) {
            return fail(400, { message: "Invalid task text." });
        }
        if (typeof currentCategory !== "string") {
            return fail(400, { message: "Invalid category." });
        }
        let categoryId: ObjectId | null = null;
        if (currentCategory !== "") {
            if (!ObjectId.isValid(currentCategory)) {
                return fail(400, { message: "Invalid category." });
            }
            const category = await db.collection("categories").findOne({
                _id: new ObjectId(currentCategory),
                userId: locals.user.id
            });
            if (!category) {
                return fail(400, { message: "Category not found." });
            }
            categoryId = category._id;
        }
        
        
        const result = await db.collection("todos").updateOne(
            {
                _id: new ObjectId(params.id),
                userId: locals.user.id
            },
            {
                $set: { text: text.trim(), categoryId: categoryId}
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
    },
};
