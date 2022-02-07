import React from 'react';
import {Spacing} from '../../components/Spacing';

const ObjectValues = ({data}) => {
    return (
        <Spacing top="16">
            <p>Object structure:</p>
            <ul className="cmds-docs-properties-list">
                {Object.keys(data).map((key, index) => {
                    const {name, description} = data[key];

                    return (
                        <li key={`arrv-${index}`} className="cmds-docs-properties-list__item">
                            <code>{key}</code> ({name}){description && `: ${description}`}
                        </li>
                    );
                })}
            </ul>
        </Spacing>
    );
};

export {ObjectValues};