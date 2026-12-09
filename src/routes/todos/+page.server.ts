
import { redirect, fail } from "@sveltejs/kit";
import { db } from "#lib/mongo.server.ts";
import { ObjectId } from "mongodb";

export async function load({ locals }) {
    if (!locals.user) {
        redirect(303, "/");
    }

    const todos = await db.collection("todos")
        .find({ userId: locals.user.id, done: false })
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

export const actions = {
    create: async ({ request, locals }) => { //create new task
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
            categoryId: null,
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
    },
    createCategory: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, "/");
        }
        const formData = await request.formData();
        const name = formData.get("name");
        if (typeof name !== "string" || !name.trim()) {
            return fail(400, {
                categoryMessage: "Enter a category name."
            });
        }
        const categoryName = name.trim();
        const duplicateCategory = await db.collection("categories").findOne({
            userId: locals.user.id,
            name: { $regex: `^${categoryName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" }
        });

        if (duplicateCategory) {
            return fail(400, {
                categoryMessage: "This category already exists."
            });
        }
        await db.collection("categories").insertOne({
            userId: locals.user.id,
            name: categoryName,
            createdAt: new Date()
        });
        return { categorySuccess: true };
    },
    deleteCategory: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, "/");
        }
        const formData = await request.formData();
        const categoryId = formData.get("categoryId");

        if (typeof categoryId !== "string" || !ObjectId.isValid(categoryId)) {
            return fail(400, { categoryMessage: "Invalid category." });
        }

        const id = new ObjectId(categoryId);
        const category = await db.collection("categories").findOne({
            _id: id,
            userId: locals.user.id
        });

        if (!category) {
            return fail(404, { categoryMessage: "Category not found." });
        }
        await db.collection("todos").updateMany(
            {
                userId: locals.user.id,
                categoryId: id
            },
            {
                $set: { categoryId: null }
            }
        );
        await db.collection("categories").deleteOne({
            _id: id,
            userId: locals.user.id
        });
        return { categorySuccess: true };
    },
};
