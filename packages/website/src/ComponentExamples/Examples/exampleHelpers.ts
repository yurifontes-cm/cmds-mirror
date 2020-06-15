const isStringType = (type, value) =>
    type === 'string' && typeof value === 'string' && !value.trimStart().startsWith('<') && type === 'string';

const createPropString = ({type, propName, propValue}) => {
    const prefix = isStringType(type, propValue) ? `"` : `{`;
    const suffix = isStringType(type, propValue) ? `"` : `}`;

    const propString = `${propName}=${prefix}${propValue}${suffix}`;

    return propString;
};

/**
 * Creates a big object with the keys and the values that it needs to render
 * the values are actually strings like `isDisabled: false`,
 */
export const createPropertyObject = (config, stateProps) => {
    const {properties, conditionalProperties, implicitProperties} = config;

    /**
     * How implicit properties will work
     *
     * If the property key exists in implicit Props
     * check its value
     * if it's value is the same as the value in implicit props, exclude adding this to the string
     */

    const conditionalPropertyKeys = Object.keys(conditionalProperties);

    const additionalProps =
        conditionalPropertyKeys.length === 0
            ? {}
            : conditionalPropertyKeys.reduce((acc, prop) => {
                  console.log('conditional property: ', prop);
                  // todo check if current property is disabledby, if it is - early return
                  const currentProperty = properties[prop];

                  console.log('current property: ', currentProperty);
                  // it blows up here
                  const {type} = currentProperty;

                  const propValue = stateProps[prop];

                  const conditionalPropsEntry = conditionalProperties[prop];

                  if (
                      !propValue ||
                      !conditionalPropsEntry ||
                      conditionalPropsEntry[propValue] === undefined ||
                      conditionalPropsEntry[propValue] === null
                  ) {
                      return acc;
                  }

                  const conditionalProperty = conditionalPropsEntry[propValue];

                  // loop de loop

                  const parsedProperties = Object.keys(conditionalProperty).reduce((acc, property) => {
                      // return an object
                      if (property === 'children') {
                          return {
                              ...acc,
                              children: conditionalProperty[property],
                          };
                      }

                      const propString = createPropString({
                          propName: property,
                          type,
                          propValue: conditionalProperty[property],
                      });
                      return {
                          ...acc,
                          [property]: propString,
                      };
                  }, {});

                  return {
                      ...acc,
                      ...parsedProperties,
                  };
              }, {});

    const propertyData = Object.keys(properties).reduce((acc, propName) => {
        const {type, disabledBy} = properties[propName];

        const isPropertyDisabled = Object.keys(disabledBy).some((disabledKey) => {
            const disabledArray = disabledBy[disabledKey];

            return disabledArray.some((disabledValue) => stateProps[disabledKey] === disabledValue);
        });

        if (
            implicitProperties[propName] === stateProps[propName] ||
            stateProps[propName] === undefined ||
            stateProps[propName] === null ||
            isPropertyDisabled
        ) {
            return acc;
        }

        const propString = createPropString({propName, type, propValue: stateProps[propName]});

        const newProperty = {
            [propName]: propString,
        };

        return {
            ...acc,
            ...newProperty,
        };
    }, {});

    // we have config and stateprops we can create conditional props

    const propObj = {
        ...propertyData,
        ...additionalProps,
    };

    return propObj;
};

export const generateChildrenCode = (config, stateProps, children) => {
    const {children: configChildren} = config;

    if (children) {
        return `${children}`;
    }

    const firstChild =
        Object.keys(configChildren).find((child) => {
            return stateProps[child];
        }) || 'default';

    // find a children prop that matches a state prop
    // if you do, return its children

    return configChildren[firstChild];
};

export const getComponentPropsCode = (propObj, wrapper) =>
    Object.keys(propObj)
        .filter((property) => property !== 'children')
        .map((prop) => {
            return propObj[prop];
        })
        .join(wrapper ? '\n            ' : '\n    ');

export const generateCodeSample = (config, stateProps) => {
    const propObj = createPropertyObject(config, stateProps);

    const {componentName, defaultProperties, wrapper} = config;

    const componentPropsCode = getComponentPropsCode(propObj, wrapper);
    const componentPropsCodeForWrapper = getComponentPropsCode(propObj, wrapper);

    const {children} = config;

    const propObjChildren = propObj.children;

    const openingTag = [componentName, defaultProperties, componentPropsCode].filter(Boolean).join('\n    ');

    const openingTagWithWrapper = [componentName, defaultProperties, componentPropsCode]
        .filter(Boolean)
        .join('\n            ');

    const tagString = children
        ? `<${openingTag}\n>
    ${generateChildrenCode(config, stateProps, propObjChildren || children)}
</${componentName}>`
        : `<${openingTag}
/>`;

    const tagStringWithWrapper = children
        ? `<${openingTagWithWrapper}\n        >
            ${generateChildrenCode(config, stateProps, propObjChildren || children)}
        </${componentName}>`
        : `<${openingTagWithWrapper}
        />`;

    if (!componentName) {
        return `${generateChildrenCode(config, stateProps, propObjChildren || children)}`;
    } else if (!wrapper) {
        return tagString;
    }

    return `${wrapper}

    return (
        ${tagStringWithWrapper}
    );
}`;
};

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

        const valueMap = {
            true: true,
            false: false,
        };

        const isAttributes = key === 'attributes';

        const isBoolean = value === 'false' || value === 'true';

        const valueParsed = isBoolean ? valueMap[value] : value;

        const parsedValues = isAttributes
            ? valueParsed.split(',').reduce((itemObj, itemValue) => {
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

export const setQueryFromState = ({state, filterKeys = []}) => {
    const stateProps = Object.keys(state)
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

    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?${queryString}`);
};
