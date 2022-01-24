import React from 'react';
import {Table, Tr, Th, Td} from '../../components/Table';

interface PropTable {
    rows?: React.ReactNode | React.ReactNode[];
    [key: string]: any;
}

export const PropTable = ({rows}: PropTable) => {
    return (
        <Table>
            <thead>
                <Tr>
                    <Th width="330px">Name</Th>
                    <Th width="200px">Type</Th>
                    <Th>Description</Th>
                </Tr>
            </thead>
            <tbody>{rows}</tbody>
        </Table>
    );
};
