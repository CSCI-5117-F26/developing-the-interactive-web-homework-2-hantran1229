<script lang="ts">
    import favicon from '#lib/assets/favicon.svg';
    import type { LayoutProps } from './$types';
    import { authClient } from '#lib/auth.client.ts';
    import { goto } from '$app/navigation';

    let { children }: LayoutProps = $props();

    const session = authClient.useSession();

    async function logout() {
        await authClient.signOut();
        await goto('/');
    }
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<nav>
		<a href="/">Home</a>
        {#if $session.data}
            <a href="/todos">My Todos</a>
            <a href="/done">Completed Tasks</a>
			<a href="/" id="signout" onclick={logout}>Sign Out</a>
        {/if}
    </nav>
</header>

<main>
	{@render children()}
</main>
<!-- 
	Color scheme: https://coolors.co/f1fffa-ccfccb-96e6b3-568259-464e47
-->
<style>
    header {
        padding: 1rem 2rem;
        background-color: #568259;
    }
    nav #signout {
        margin-left: auto;
    }
    nav {
        display: flex;
        gap: 1.5rem;
        align-items: center;
    }

    nav a {
        text-decoration: none;
        color: #CCFCCB;
        font-weight: bold;
    }

    nav a:hover {
        text-decoration: underline;
    }

	:global(body) {
        background-color: #F1FFFA;
        color: #464e47;
        font-family: Arial, sans-serif;
    }

    :global(a:not(header a)) {
        color: #568259;
        font-weight: bold;
    }

    :global(button) {
        padding: 0.5rem 1rem;
        margin-right: 0.5rem;
        cursor: pointer;
        background-color: #ccfccb;
        color: #464e47;
        border-radius: 7px;
        /* border: none; */
    }
    :global(button:hover) {
        background-color: #96E6B3;
    }

    :global(.user-input) {
        border: none;
        border-bottom: 2px solid #568259;
        outline: none;
        background: transparent;
        padding: 0.5rem;
        font-size: 1rem;
        width: 250px;
    }
    :global(.user-input:focus) {
        border-bottom: 2px solid #285c38;
    }
    :global(a) {
        text-decoration: none;
    }
    :global(a:hover) {
        text-decoration: underline;
    }
    :global(.nav-link) {
        color: #568259;
        font-weight: bold;
        text-decoration: underline;
    }
    :global(.nav-link:hover) {
        text-decoration: none;
    }
    :global(main) {
        margin-left: 1rem;
        margin-right: 1rem;
        padding: 1rem;
    }
    :global(.todo-text) {
        margin-bottom: 0.4rem;
    }
</style>
