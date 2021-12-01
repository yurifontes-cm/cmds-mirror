import React from 'react';
import {Spacing} from '@cmds/spacing';

const TypeDefinitions = ({title = 'Array structure:', data}) => {
    if (data && Object.keys(data).length > 0) {
        for (const item in data) {
            return (
                <React.Fragment>
                    {Object.keys(data).map((key, index) => {
                        const propTable = data[key];

                        return (
                            <Spacing top="small">
                                <p>{key} structure:</p>
                                <ul className="cmds-docs-properties-list">
                                    {Object.keys(propTable).map((propKey, propIndex) => {
                                        const item = propTable[propKey];

                                        return (
                                            <li key={`prop-${index}-${propIndex}`} className="cmds-docs-properties-list__item">
                                                <code>{propKey}</code> ({item.tsType.name}){item.description && `: ${item.description}`}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Spacing>
                        );
                    })}
                </React.Fragment>
            );
        }
    } else {
        return null;
    }
}

export {TypeDefinitions};