
<script lang="ts">
    let { data } = $props();
</script>

<svelte:head>
    <title>Completed Tasks - {data.category.name}</title>
</svelte:head>

<main>
    <h1>Completed Tasks</h1>
    <h2>{data.category.name}</h2>

    <p>Showing completed tasks in this category.</p>

    <div class="navigation">
        <a href="/done">← View Completed Tasks</a>
        <a href={`/todos/${data.category.id}`}>View Active Tasks →</a>
    </div>

    <h3>Completed Tasks</h3>

    {#if data.todos.length === 0}
        <p>You haven't completed any tasks in this category yet.</p>
    {:else}
        {#each data.todos as todo}
            <div class="todo-item">
                <input
                    type="checkbox"
                    checked
                    disabled
                    aria-label="Completed task"
                />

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

    .todo-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.75rem;
    }

    .todo-text {
        display: block;
        max-width: 500px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-decoration: line-through;
        opacity: 0.7;
    }
</style>
