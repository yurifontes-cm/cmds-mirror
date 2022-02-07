import React from 'react';
import {Spacing} from '../../components/Spacing';


const getTypeInformation = (propItem) => (
    `(${propItem.tsType.name})${propItem.description ? `: ${propItem.description}` : null}`
);

const TypeDefinitions = ({title = 'Array structure:', data}) => {

    if (!data || Object.keys(data).length === 0) {
        return null;
    }

    return (
        <React.Fragment>
            {Object.keys(data).map((key, index) => {
                const propTable = data[key];
                const hasElements = Boolean(propTable.elements);

                const mappableItem = hasElements ? propTable.elements : propTable;

                return (
                    <Spacing top="16">
                        <p>{key} structure:</p>
                        <ul className="cmds-docs-properties-list">
                            {Object.keys(mappableItem).map((propKey, propIndex) => {
                                const propItem = mappableItem[propKey];


                                const listObject = hasElements ? {
                                    listValue: propItem.value,
                                    typeInformation: undefined,
                                } : {
                                    listValue: propKey,
                                    typeInformation:  getTypeInformation(propItem),
                                }

                                return (
                                    <li key={`prop-${index}-${propIndex}`} className="cmds-docs-properties-list__item">
                                        <code>{listObject.listValue}</code> {listObject.typeInformation}
                                    </li>
                                )
                            })}
                        </ul>
                    </Spacing>
                );
            })}
        </React.Fragment>
    );

}

export {TypeDefinitions};
