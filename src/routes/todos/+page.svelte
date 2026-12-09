<script lang="ts">
    let { data, form } = $props();
    let newTodo = $state("");
</script>

<svelte:head>
    <title>{data.userName}'s To-Do List</title>
</svelte:head>

<main>
    <h1>{data.userName}'s To-Do List</h1>
    <div class="todo-container">
        <section class="category-section">
            <h2>Categories</h2>
            <form method="POST" action="?/createCategory">
                <input class="user-input" type="text" name="name" placeholder="Enter a category name..." maxlength="50" required/>
                <button type="submit">Add Category</button>
            </form>

            {#if form?.categoryMessage}
                <p>{form.categoryMessage}</p>
            {/if}

            {#if data.categories.length === 0}
                <p>No categories yet. Create a category to organize your tasks.</p>
            {:else}
                <div class="categories">
                    <div class="category-item">
                        <a href="/todos" class="category-link">All Categories</a>
                        <div class="delete-placeholder"></div>
                    </div>
                    {#each data.categories as category}
                        <div class="category-item">
                            <a href={`/todos/${category.id}`} class="category-link">
                                {category.name}
                            </a>

                            <form method="POST" action="?/deleteCategory">
                                <input
                                    type="hidden"
                                    name="categoryId"
                                    value={category.id}
                                />
                                <button type="submit">Delete</button>
                            </form>
                        </div>
                    {/each}
                </div>
            {/if}
        </section>

        <section class="tasks-section">
            <h2>Current Tasks</h2>
            <form method="POST" action="?/create">
                <input class="user-input" type="text" name="text" bind:value={newTodo} placeholder="Enter your todo here..." maxlength="500" required />
                <button type="submit">Add Task</button>
            </form>

            {#if form?.message}
                <p>{form.message}</p>
            {/if}
            {#if data.todos.length === 0}
                <p>There is no current tasks for you. Horray!</p>
            {:else}
                {#each data.todos as todo}
                    <div class="todo-item">
                        <form method="POST" action="?/complete">
                            <input type="hidden" name="todoId" value={todo.id}/>
                            <input type="checkbox" aria-label={`Mark ${todo.text} as done`}
                                onchange={(event) => {
                                    if (event.currentTarget.checked) {
                                        event.currentTarget.form?.requestSubmit();
                                    }
                                }}
                            />
                        </form>
                        <a class="todo-text" href={`/todo/${todo.id}`}>
                            {todo.text}
                        </a>
                    </div>
                {/each}
            {/if}
            <a class="nav-link" href="/done">View Completed Tasks &#11166;</a>
        </section>
    </div>
</main>

<style>
    .todo-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
    }
    .todo-item form {
        margin: 0;
    }
    .categories {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        margin: 1rem 0;
    }
    .category-link {
        padding: 0.5rem 1rem;
        border: 1px solid #568259;
        border-radius: 8px;
        text-decoration: none;
        width: 100%;
    }
    .category-link:hover {
        background-color: #568259;
        color: white;
    }
    .category-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
    }

    .category-item form {
        margin: 0;
    }

    .todo-container {
        display: grid;
        grid-template-columns: 3fr 7fr;
        gap: 2rem;
        align-items: start;
    }
    .tasks-section {
        padding: 1.25rem;
        border: 1px solid #d5e5d7;
        border-radius: 10px;
        background-color: white;
    }
    .tasks-section > form {
        margin-bottom: 1.3rem;
    }
</style>