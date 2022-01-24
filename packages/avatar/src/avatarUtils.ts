/**
 * Returns true if value contains a character
 * @param string of text
 * @param string representing character
 */
export const valueIncludes = (value: string, character: string) => {
    return value.includes(character) ? true : false;
}

/**
 * Checks if value is lowercase
 * @param string of text
 */
export const isLowerCase = (value: string) => value === value.toLowerCase();

/**
 * Separates string into array of values based on a separator character
 * @param string of text
 * @param string representing character
 */
export const splitValueByCharacter = (value: string, character: string) => value.split(character);