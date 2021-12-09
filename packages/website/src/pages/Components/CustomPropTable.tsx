import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CopyButton} from '../../components/CopyButton';

const CustomPropTable = ({rows}: any) => {
    return (
        <div>
            <Spacing top="large" bottom="small">
                <h2 id="tab-name-technical-custom-props" className="cmds-docs-heading-size-large">CSS Custom Properties</h2>
            </Spacing>
            <Spacing between="base">
                <p>The custom properties interface gives access to specific values in a component to extend the component to meet changing requirements.</p>
            </Spacing>
        <Table>
            <thead>
                <Tr>
                    <Th width="50%">Name</Th>
                    <Th>Description</Th>
                </Tr>
            </thead>
            <tbody>{rows.map((row, index) => {
                return (
                    <Tr key={`custom-${index}`}>
                        <Td>
                            <CopyButton><code>{row.name}</code></CopyButton>
                        </Td>
                        <Td>{row.description}</Td>
                    </Tr>
                )
            })}</tbody>
        </Table>
        </div>
    );
};

export {CustomPropTable};