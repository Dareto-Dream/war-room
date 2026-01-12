// src/lib/game/resolveTurn.ts
import { gameState } from "./state";
import { evaluateAdjective } from "./grammar";
import { makeFlow } from "./flows";

const NOUNS = {
	recursos: { gender: "m", number: "p" },
	suministros: { gender: "m", number: "p" }
} as const;

export function resolveTurn() {
	gameState.flows = [];

	for (const cmd of Object.values(gameState.commands)) {
		if (!cmd) continue;

		const noun = NOUNS[cmd.noun as keyof typeof NOUNS];
		if (!noun) continue;

		const issues = evaluateAdjective(
			noun.gender,
			noun.number,
			cmd.adjective
		);

		const flow = makeFlow(cmd.department, cmd.target, issues);
		gameState.flows.push(flow);
	}
}
