// src/lib/game/state.ts
import type { Command, Flow, DepartmentId } from "./types";

export type GameState = {
	turn: number;
	commands: Partial<Record<DepartmentId, Command>>;
	flows: Flow[];
};

export const gameState: GameState = {
	turn: 1,
	commands: {},
	flows: []
};

export function submitCommand(cmd: Command) {
	gameState.commands[cmd.department] = cmd;
}

export function clearTurn() {
	gameState.commands = {};
	gameState.flows = [];
	gameState.turn++;
}
