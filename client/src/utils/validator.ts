export const isValid = (value: string | boolean | null | undefined): boolean =>
	value !== "" && value !== null && value !== undefined;