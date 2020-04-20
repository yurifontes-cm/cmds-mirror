import React from 'react';
import {docsVariablesByName} from '../../docsVariablesByName';
import {Spacing} from '@cmds/spacing';
import {tokenMap} from '@cmds/css-internal';

// any variable string I come across needs to be interpolated

const getInterpolatedValue = (rawValue) => {
    const interpolatedValue = tokenMap[rawValue];

    return interpolatedValue || rawValue;
};

const ComponentSpecs = ({name}) => {
    const componentVariables = docsVariablesByName[name];

    const variablesByCategory = componentVariables
        .filter((item) => {
            const {category, hidden} = item;

            // there's an undefined in there

            return !hidden && category !== 'none';
        })
        .reduce((acc, curr) => {
            const {category, id, value} = curr;

            const parsedValue = getInterpolatedValue(value);

            const variable = {id, value: parsedValue};

            const existingCategory = acc[category];

            return {
                ...acc,
                [category]: [...(existingCategory || []), variable],
            };
        }, {});

    // organise by category

    // add titles for each category

    // filter out none

    // interpolate variables

    // clean up data, provide displayProperty in data

    return (
        <div>
            {Object.keys(variablesByCategory).map((categoryName) => {
                return (
                    <Spacing bottom="base">
                        <Spacing bottom="small">
                            <h2 style={{fontWeight: 700}}>{categoryName}</h2>
                        </Spacing>

                        {variablesByCategory[categoryName].map((variableItem) => {
                            return (
                                <p>
                                    {variableItem.id}: {variableItem.value}
                                </p>
                            );
                        })}
                    </Spacing>
                );
            })}
            {/*             
            {componentVariables.map((variable) => {
                return (
                    <p>
                        {variable.id} {variable.value} {variable.category}
                    </p>
                );
            })} */}
        </div>
    );
};

export {ComponentSpecs};
