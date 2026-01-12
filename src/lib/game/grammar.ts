// src/lib/game/grammar.ts
import type { Adjective } from "./types";

export function evaluateAdjective(
	nounGender: "m" | "f",
	nounNumber: "s" | "p",
	adj: Adjective
) {
	let issues = {
		gender: adj.gender !== nounGender,
		number: adj.number !== nounNumber,
		placement: false
	};

	// placement-sensitive adjectives
	if (["gran", "grande", "viejo", "nuevo"].includes(adj.word)) {
		issues.placement = adj.placement !== "after";
	}

	return issues;
}
