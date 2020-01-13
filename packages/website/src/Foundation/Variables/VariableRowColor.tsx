import React from 'react';
import {Td} from '@cmds/table';

const VariableRowColor = ({variableId, value}) => {
    return (
        <tr>
            <th scope="row" className="c-props-table__row-heading"><code>{variableId}</code></th>
            <Td>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        <div className="c-props-table__swatch" style={{backgroundColor: value}} />
                    </div>
                    <div className="cmds-grid__item">{value}</div>
                </div>
            </Td>
        </tr>
    );
}

export {VariableRowColor};