
<script lang="ts">
    let { data } = $props();
</script>

<svelte:head>
    <title>Completed Tasks</title>
</svelte:head>

<main>
    <h1>Completed Tasks</h1>

    {#if data.todos.length === 0}
        <p>No completed tasks yet. Add some tasks to your list!</p>
    {:else}
        {#each data.todos as todo}
            <div class="todo-item">
                <input type="checkbox" checked disabled aria-label="Completed task" />
                <a href={`/todo/${todo.id}`}> {todo.text} </a>
            </div>
        {/each}
    {/if}
</main>

<style>
    .todo-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
    }
</style>
