export const getPropsFromQueryString = () => {
    const {location} = window;
    const {href} = location;
    const {hash} = location;

    const queryString = hash.split('?')[1];

    if (!queryString) {
        return {};
    }

    const properties = queryString.split('&');

    const appliedProperties = properties.reduce((acc, curr) => {
        const [key, value] = curr.split('=');

        const valueMap: {[key: string]: any} = {
            true: true,
            false: false,
        };

        const isAttributes = key === 'attributes';

        const isBoolean = value === 'false' || value === 'true';

        const valueParsed = isBoolean ? valueMap[value] : value;

        const parsedValues = isAttributes
            ? valueParsed.split(',').reduce((itemObj: any, itemValue: any) => {
                  return {
                      ...itemObj,
                      [itemValue]: true,
                  };
              }, {})
            : valueParsed;

        const property = key !== 'attributes' ? {[key]: parsedValues} : parsedValues;

        return {
            ...acc,
            ...property,
        };
    }, {});

    return appliedProperties;
};

export const generateQueryFromState = ({state, filterKeys = []}: any) => {
    const stateProps: {[key: string]: any} = Object.keys(state)
        .filter((key) => {
            return !filterKeys.includes(key);
        })
        .reduce((acc, currentKey) => {
            const currentValue = state[currentKey];

            if (currentValue === '' || currentValue === undefined) {
                return acc;
            }

            return {
                ...acc,
                ...{[currentKey]: currentValue},
            };
        }, {});

    const queryString = Object.keys(stateProps)
        .map((key) => key + '=' + stateProps[key])
        .join('&');

    return queryString;
};

export const setQueryFromState = ({state, filterKeys = []}: any) => {
    const queryString = generateQueryFromState({state, filterKeys});

    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?${queryString}`);
};

export const publicComponentFilter = ['Datepicker', 'FormLabel', 'CmHeader'];