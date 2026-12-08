
<script lang="ts">
    let { data, form } = $props();

    let text = $state(data.todo.text);
</script>

<svelte:head>
    <title>Edit Task</title>
</svelte:head>

<main>
    <h1>Edit Task</h1>
    <form id="save-task" method="POST" action="?/save">
        <label for="text">Task:</label>
        <textarea id="text" name="text" bind:value={text} rows="5" maxlength="500" required></textarea>

        <!-- serv err msg  -->
        {#if form?.message} 
            <p>{form.message}</p>
        {/if}

    </form>

    <div class="edit-task">
        <button type="submit" form="save-task">Save</button>

        {#if !data.todo.done}
            <form method="POST" action="?/complete">
                <button type="submit">Mark as done</button>
            </form>
        {:else}
            <form method="POST" action="?/undone">
                <button type="submit">Mark as undone</button>
            </form>
        {/if}
    </div>
    <p>
        <a href="/todos">← Back to My To-Do List</a>
    </p>
</main>

<style>
    main {
        max-width: 600px;
        margin: 2rem auto;
        padding: 1rem;
    }

    textarea {
        display: block;
        width: 100%;
        box-sizing: border-box;
        margin: 0.5rem 0 1rem;
        padding: 0.75rem;
        font: inherit;
        resize: vertical;
    }

    .edit-task {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
</style>
