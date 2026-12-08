<script lang="ts">
    let { data } = $props();
</script>

<svelte:head>
    <title>My To-Do List</title>
</svelte:head>

<main>
    <h1>My To-Do List</h1>

    <h2>Current Tasks</h2>

    {#if data.todos.length === 0}
        <p>There is no current tasks for you. Horray!</p>
    {:else}
        {#each data.todos as todo}
            <div>
                <a href={`/todo/${todo.id}`}>
                    {todo.text}
                </a>
            </div>
        {/each}
    {/if}
    <!-- add category here -->
</main>