<script lang="ts">
	import { gameState } from "$lib/game/state";
</script>

{#each gameState.flows as flow}
	<img
		src={`/assets/arrows/flow_${flow.quality}.svg`}
		style={`
			opacity: ${flow.strength};
			width: ${300 * flow.strength}px;
		`}
	/>
{/each}
