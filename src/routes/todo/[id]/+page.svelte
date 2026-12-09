
<script lang="ts">
    let { data, form } = $props();

    let text = $state(data.todo.text);
    let currentCategory = $state(data.todo.categoryId);
</script>

<svelte:head>
    <title>Edit Task</title>
</svelte:head>

<main>
    <h1>Edit Task</h1>
    <form id="save-task" method="POST" action="?/save">
        <label for="category">Category:</label>
        <select id="category" name="categoryId" bind:value={currentCategory}>
            <option value="">No category</option>
            {#each data.categories as category}
                <option value={category.id}>{category.name}</option>
            {/each}
        </select>
        {#if currentCategory}
            <p>Current category: {data.categories.find(category => category.id === currentCategory)?.name}</p>
        {:else}
            <p>No category selected</p>
        {/if}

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
        <a class="nav-link" href="/todos">&#11164; Return To To-Do List</a>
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
    #category {
        display: block;
        width: 100%;
        box-sizing: border-box;
        padding: 0.65rem 0.75rem;
        margin: 0.5rem 0 1rem;
        font-size: 1rem;
        font-family: inherit;
        color: #464e47;
        background-color: white;
        border: 1px solid #568259;
        border-radius: 7px;
        cursor: pointer;
        outline: none;
    }

    #category:focus {
        border-color: #285c38;
        box-shadow: 0 0 0 2px rgba(86, 130, 89, 0.2);
    }
</style>
