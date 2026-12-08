<script lang="ts">
    let { data, form } = $props();
    let newTodo = $state("");
</script>

<svelte:head>
    <title>My To-Do List</title>
</svelte:head>

<main>
    <h1>My To-Do List</h1>
    <form method="POST" action="?/create">
        <input class="user-input" type="text" name="text" bind:value={newTodo} placeholder="Type your todo here..." maxlength="500" required />
        <button type="submit">Add Task</button>
    </form>

    {#if form?.message}
        <p>{form.message}</p>
    {/if}

    <h2>Current Tasks</h2>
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
                <a href={`/todo/${todo.id}`}>
                    {todo.text}
                </a>
            </div>
        {/each}
    {/if}
    <a href="/done">View Completed Tasks</a>
    <!-- add category here -->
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
</style>