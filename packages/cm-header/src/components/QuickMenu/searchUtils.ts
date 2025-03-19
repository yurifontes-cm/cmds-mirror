export const normalizeString = (str: string) => str && str.toLowerCase().trim();

export const createContainsString = (arr: string[]) => (arr && arr.length > 0 ? arr.join(' ') : undefined);
