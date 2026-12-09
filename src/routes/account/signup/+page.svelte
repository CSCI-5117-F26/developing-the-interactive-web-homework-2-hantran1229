<script lang="ts">
    import { authClient } from "#lib/auth.client.ts";
    import { goto } from "$app/navigation";
    import { resolve } from '$app/paths';

    const session = authClient.useSession();

    let name = $state("")
    let email = $state("")
    let password = $state("")
    let confirmPassword = $state("")
    let errMsg = $state("")

    $effect(() => {
        if ($session.data) {
            goto(resolve("/todos"));
        }
    });

    async function signup(e: SubmitEvent) {
        e.preventDefault();
        errMsg = "";

        if (password !== confirmPassword) {
            errMsg = "Passwords do not match. Try again.";
            return
        }
        const { error } = await authClient.signUp.email(
            { name, email, password }, 
            {
                onError: (ctx) => {
                if (ctx.error.code === "PASSWORD_TOO_SHORT") {
                    errMsg = "Password must be at least 8 characters.";
                    return;
                }
                errMsg = ctx.error.message;
                },
            }
        );
        if (error) {
            errMsg = error.message ?? "Sign up failed.";
        }
        else {
            await goto(resolve("/todos"));
        }
    }
</script>

<svelte:head>
    <title>Create Account</title>
</svelte:head>

<main>
    <h1>Create Account</h1>
    <form id="signup-form" onsubmit={signup}>
        <input class="user-input" bind:value={name} placeholder="Name" required/>
        <input class="user-input" bind:value={email} placeholder="Email" type="email" required/>
        <input class="user-input" bind:value={password} placeholder="Password" type="password" required/>
        <input class="user-input" bind:value={confirmPassword} placeholder="Confirm Password" type="password" required/>
        <button type="submit">Sign Up</button>
        {#if errMsg}
            <p>{errMsg}</p>
        {/if}
    </form>

    <p>Already have an account? <a href="/">Log in</a></p>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    #signup-form {
        display: flex;
        flex-direction: column;
        gap: 3rem;
    }
    #signup-form p {
        margin: 0;
        text-align: center;
    }
    #signup-form button {
        width: 100%;
        box-sizing: border-box;
    }
</style>
