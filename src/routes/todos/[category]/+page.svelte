
<script lang="ts">
    let { data, form } = $props();
    let newTodo = $state("");
</script>

<svelte:head>
    <title>{data.userName}'s To-Do List - {data.category.name}</title>
</svelte:head>

<main>
    <h1>{data.userName}'s To-Do List</h1>

    <div class="todo-container">
        <section class="category-section">
            <h2>Categories</h2>

            <div class="categories">
                <a href="/todos" class="category-link">All Categories</a>

                {#each data.categories as category}
                    <a
                        href={`/todos/${category.id}`}
                        class="category-link"
                        aria-current={category.id === data.category.id ? "page" : undefined}
                    >
                        {category.name}
                    </a>
                {/each}
            </div>
        </section>

        <section class="tasks-section">
            <h2>Current Tasks in {data.category.name}</h2>

            <form method="POST" action="?/create">
                <input class="user-input" type="text"  name="text" bind:value={newTodo} placeholder="Enter your todo here..." maxlength="500" required/>
                <button type="submit">Add Task</button>
            </form>

            {#if form?.message}
                <p>{form.message}</p>
            {/if}

            {#if data.todos.length === 0}
                <p>There are no current tasks in this category. Hooray!</p>
            {:else}
                {#each data.todos as todo}
                    <div class="todo-item">
                        <form method="POST" action="?/complete">
                            <input type="hidden" name="todoId" value={todo.id} />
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

            <a class="nav-link" href={`/done/${data.category.id}`}>
                View Completed Tasks In This Category &#11166;
            </a>
        </section>
    </div>
</main>

<style>
    .todo-container {
        display: grid;
        grid-template-columns: 3fr 7fr;
        gap: 2rem;
        align-items: start;
    }

    .categories {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        margin: 1rem 0;
    }

    .category-link {
        display: block;
        padding: 0.5rem 1rem;
        border: 1px solid #568259;
        border-radius: 8px;
        text-decoration: none;
    }

    .category-link:hover,
    .category-link[aria-current="page"] {
        background-color: #568259;
        color: white;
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

    .todo-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
    }

    .todo-item form {
        margin: 0;
    }
</style>
