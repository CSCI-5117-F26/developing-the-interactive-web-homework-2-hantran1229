<script lang="ts">
  import { authClient } from "#lib/auth.client.ts";
  import { goto } from "$app/navigation";
  import { resolve } from '$app/paths';

  const session = authClient.useSession();
  
  $effect(() => {
    if ($session.data) {
          goto(resolve('/todos'));
      }
  });
  
  let email = $state("")
  let password = $state("")
  let errMsg = $state("")

  async function login() {
    errMsg = "";

    const { error } = await authClient.signIn.email({ email, password });

    if (error) {
      errMsg = error.message ?? "Login failed.";
    }
    else {
      await goto(resolve("/todos"));
    }
  }
  
</script>
    <div>
      <h1>ToDo Lis</h1>
      {#if $session.data}
        <div>
          <p>Hello {$session.data.user.name}</p>
          <button
            onclick={async () => {
              await authClient.signOut();
            }}
          >
            Sign Out
          </button>
        </div>
      {:else}
      <h1>Login</h1>
        <form onsubmit={(event) => { event.preventDefault(); login(); }}>
          <div>
            <input class="user-input" bind:value={email} placeholder="Email" type="email" required>
            <input class="user-input" bind:value={password} placeholder="Password" type="password" required>
            <button type="submit">Log in</button>
          </div>
          {#if errMsg}
              <p>{errMsg}</p>
          {/if}
        </form>

        <p>No account? <a href="/account/signup">Sign up</a></p>
      {/if}
    </div>