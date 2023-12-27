import React from 'react';
import {MarkdownParser} from './MarkdownParser';
import {Spacing} from '../../components/Spacing';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CopyButton} from '../../components/CopyButton';
import {HeadingWithLink} from '../../components/HeadingLink';

const CustomPropTable = ({rows}: any) => {
    return (
        <div>
            <Spacing top="48" bottom="16">
                <HeadingWithLink
                    id="custom-props"
                    component={<h2 className="cmds-docs-heading-size-large">CSS Custom Properties</h2>}
                />
            </Spacing>
            <Spacing between="24">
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
                            <CopyButton style={{textAlign: 'left'}}><code>{row.name}</code></CopyButton>
                        </Td>
                        <Td>
                            <MarkdownParser data={row.description} />
                        </Td>
                    </Tr>
                )
            })}</tbody>
        </Table>
        </div>
    );
};

export {CustomPropTable};