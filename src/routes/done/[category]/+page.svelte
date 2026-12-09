
<script lang="ts">
    let { data } = $props();
</script>

<svelte:head>
    <title>{data.userName}'s Completed Tasks - {data.category.name}</title>
</svelte:head>

<main>
    <h1>{data.userName}'s Completed Tasks</h1>

    <div class="todo-container">
        <section class="category-section">
            <h2>Categories</h2>

            <div class="categories">
                <a href="/done" class="category-link">All Categories</a>

                {#each data.categories as category}
                    <a href={`/done/${category.id}`} class="category-link" aria-current={category.id === data.category.id ? "page" : undefined}>
                        {category.name}
                    </a>
                {/each}
            </div>
        </section>

        <section class="tasks-section">
            <h2>Completed Tasks in {data.category.name}</h2>

            {#if data.todos.length === 0}
                <p>You haven't completed any tasks in this category yet.</p>
            {:else}
                {#each data.todos as todo}
                    <div class="todo-item">
                        <input type="checkbox" checked disabled aria-label="Completed task" />
                        <a class="todo-text" href={`/todo/${todo.id}`}> {todo.text} </a>
                    </div>
                {/each}
            {/if}

            <a class="nav-link" href={`/todos/${data.category.id}`}> &#11164; Current Tasks In This Category </a>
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
    .todo-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
    }
    .todo-item input {
        flex-shrink: 0;
        margin: 0;
    }
    .todo-text {
        color: #888;
        font-weight: normal;
    }
</style>
