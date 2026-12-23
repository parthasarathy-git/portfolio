export type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;
export const sky: Draw, city: Draw, beach: Draw, reef: Draw;
export const blend: (from: string, to: string) => Draw;
export const art: Record<"faller" | "diver" | "fish" | "shoal" | "turtle" | "jelly" | "angler", HTMLCanvasElement>;
