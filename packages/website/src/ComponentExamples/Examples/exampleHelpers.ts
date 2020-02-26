
export const createPropertyObject = (config, stateProps) => {
    const {properties} = config;

    const propertyData = Object.keys(properties).reduce((acc, propName) => {
        const {type, disabledBy} = properties[propName];

        const isPropertyDisabled = Object.keys(disabledBy).some((disabledKey) => {
            const disabledArray = disabledBy[disabledKey];

            return disabledArray.some((disabledValue) => stateProps[disabledKey] === disabledValue);
        });

        if (!stateProps[propName] || isPropertyDisabled) {
            return acc;
        }

        // separator for string types is talking marks, everything else is expression
        const separatorStart = type === 'string' ? `"` : `{`;
        const separatorEnd = type === 'string' ? `"` : `}`;

        const propString = `${propName}=${separatorStart}${stateProps[propName]}${separatorEnd}`;

        const newProperty = {
            [propName]: propString,
        };

        return {
            ...acc,
            ...newProperty,
        };
    }, {});

    return propertyData;
};


export const generateChildrenCode = (config, stateProps) => {
    const {children} = config;

    const firstChild =
        Object.keys(children).find((child) => {
            return stateProps[child];
        }) || 'default';

    // find a children prop that matches a state prop
    // if you do, return its children

    return children[firstChild];
};

export const getComponentPropsCode = propObj => Object.keys(propObj)
    .map((prop) => {
        return propObj[prop];
    })
    .join(' ');


export const generateCodeSample = (config, stateProps) => {

    const propObj = createPropertyObject(config, stateProps);

    const componentPropsCode = getComponentPropsCode(propObj);

    const {componentName, defaultProperties} = config;

    const openingTag = [componentName, defaultProperties, componentPropsCode].join(' ');

    return `<${openingTag}>${generateChildrenCode(config, stateProps)}</${componentName}>`;

}