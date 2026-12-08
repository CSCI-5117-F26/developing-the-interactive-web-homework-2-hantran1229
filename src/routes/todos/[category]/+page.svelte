
<script lang="ts">
    let { data, form } = $props();
    let newTodo = $state("");
</script>

<svelte:head>
    <title>My To-Do List - {data.category.name}</title>
</svelte:head>

<main>
    <h1>My To-Do List</h1>
    <h2>{data.category.name}</h2>
    <p>Showing active tasks in this category.</p>

    <div class="navigation">
        <a href="/todos">← All Tasks</a>
        <a href={`/done/${data.category.id}`}>View Completed Tasks →</a>
    </div>

    <form method="POST" action="?/create">
        <input class="todo-input" type="text" name="text" bind:value={newTodo} placeholder="Type your todo here..." maxlength="500" required/>
        <button type="submit">Add Task</button>
    </form>

    {#if form?.message}
        <p>{form.message}</p>
    {/if}

    <h3>Current Tasks</h3>

    {#if data.todos.length === 0}
        <p>There are no current tasks in this category. Hooray!</p>
    {:else}
        {#each data.todos as todo}
            <div class="todo-item">
                <form method="POST" action="?/complete">
                    <input
                        type="hidden"
                        name="todoId"
                        value={todo.id}
                    />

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
</main>

<style>
    main {
        max-width: 600px;
        margin: 2rem auto;
        padding: 1rem;
    }

    .navigation {
        display: flex;
        gap: 1.5rem;
        margin: 1rem 0 2rem;
    }

    .todo-input {
        border: none;
        border-bottom: 2px solid #568259;
        outline: none;
        background: transparent;
        padding: 0.5rem;
        font-size: 1rem;
        width: 300px;
    }

    .todo-input:focus {
        border-bottom-color: #285c38;
    }

    .todo-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.75rem;
    }

    .todo-item form {
        margin: 0;
    }

    .todo-text {
        display: block;
        max-width: 500px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
</style>
