import React, {useRef} from 'react';
import {Td} from '@cmds/table';
import copy from 'clipboard-copy';

const VariableRow = ({variableId, aliasId, value, type}) => {

    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {

        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText);

    }

    return (
        <tr>
            <th scope="row" className="c-props-table__row-heading">
                {aliasId ? (
                    <p>
                        <button onClick={copyCode}>
                            <code>{variableId}</code>
                        </button>
                        <br />
                        <button onClick={copyCode}>
                            <code>{aliasId}</code>
                        </button>
                    </p>
                ) : (
                    <button onClick={copyCode}>
                        <code>{variableId}</code>
                    </button>
                )}
            </th>
            <Td>
                <button onClick={copyCode}>{value}</button>
            </Td>
            <Td>{type}</Td>
        </tr>
    );
}

export {VariableRow};
