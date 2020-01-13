import React from 'react';
import {Td} from '@cmds/table';

const VariableRow = ({variableId, aliasId, value}) => {
    return (
        <tr>
            <th scope="row" className="c-props-table__row-heading">
                {aliasId ? 
                <p>
                <code>{variableId}</code><br />
                <code>{aliasId}</code>
            </p> : <code>{variableId}</code>}
                
            </th>
            <Td>{value}</Td>
        </tr>
    )
}

export {VariableRow};
