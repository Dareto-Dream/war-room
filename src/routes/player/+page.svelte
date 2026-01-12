<script lang="ts">
	import { submitCommand } from "$lib/game/state";

	function send() {
		submitCommand({
			department: "economy",
			target: "logistics",
			noun: "recursos",
			adjective: {
				word: "barata",
				gender: "f",
				number: "s",
				placement: "after"
			}
		});
	}
</script>

<button on:click={send}>Submit Order</button>
