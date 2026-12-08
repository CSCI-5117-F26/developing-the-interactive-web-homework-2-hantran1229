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
			<a href="/" onclick={logout}>Sign Out</a>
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
</style>
