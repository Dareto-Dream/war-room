// src/lib/game/flows.ts
import type { Flow } from "./types";

export function makeFlow(
	from: string,
	to: string,
	issues: { gender: boolean; number: boolean; placement: boolean }
): Flow {
	let strength = 1;
	let quality: Flow["quality"] = "clean";

	if (issues.gender || issues.number) {
		strength *= 0.6;
		quality = "unstable";
	}

	if (issues.number && issues.gender) {
		quality = "split";
	}

	if (issues.placement) {
		strength *= 0.4;
		quality = "corrupt";
	}

	return { from, to, strength, quality };
}
