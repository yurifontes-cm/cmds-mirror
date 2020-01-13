import React from 'react';
import {Th} from '@cmds/table';

interface VariableHeadingProps {
    title: React.ReactNode;
    isLegacy?: boolean;
}
const VariableHeading = ({title, isLegacy}: VariableHeadingProps) => {
    return (
        <tr>
            <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">
                {isLegacy && (<React.Fragment><span role="img" aria-label="Caution: use legacy values as a last resort">⚠️</span>&nbsp;</React.Fragment>)}{title}</Th>
        </tr>
    )
}

export {VariableHeading};