import React from 'react';
import {Spacing} from '../../components/Spacing';

const AvailableValues = ({data, defaultValue}) => {
    return (
        <Spacing top="16">
            <p>Available values:</p>
            <ul className="cmds-docs-properties-list">
                {data.map((val: {[key: string]: string}, index) => {
                    const isDefaultValue = defaultValue && defaultValue.value === val.value;

                    return (
                        <li key={`av-${index}`} className="cmds-docs-properties-list__item">
                            <code>{val.value}</code> {isDefaultValue && <span>(default)</span>}
                        </li>
                    );
                })}
            </ul>
        </Spacing>
    );
};

export {AvailableValues};