// src/lib/game/types.ts

export type DepartmentId =
	| "economy"
	| "logistics"
	| "military"
	| "intelligence"
	| "diplomacy";

export type Adjective = {
	word: string;
	gender: "m" | "f";
	number: "s" | "p";
	placement: "before" | "after";
};

export type Command = {
	department: DepartmentId;
	target: DepartmentId;
	noun: string;
	adjective: Adjective;
};

export type FlowQuality = "clean" | "unstable" | "corrupt" | "split";

export type Flow = {
	from: DepartmentId;
	to: DepartmentId;
	quality: FlowQuality;
	strength: number; // 0–1
};
