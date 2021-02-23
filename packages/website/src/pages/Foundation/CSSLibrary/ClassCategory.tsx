import React from 'react';
import {Table, Tr, Th, Td} from '@cmds/table';
import {CopyButton} from '../../../components/CopyButton';
import {HeadingWithLink} from '../../../components/HeadingLink';

const ClassCategory = ({id, items, name}) => {
    return (
        <React.Fragment>
            <div className="cmds-docs-typography">
                <HeadingWithLink component={<h2>{name}</h2>} id={id} />
            </div>
            <Table id={`class-category-${id}`}>
                <thead>
                    <Tr id="item-types">
                        <Th width="35%">Class</Th>
                        <Th>Description</Th>
                    </Tr>
                </thead>
                <tbody>
                    {items.map(({description, name: itemName}) => {
                        return (
                            <Tr key={itemName} id={`class-name-${itemName}`}>
                                <Td>
                                    <CopyButton>
                                        <code>{itemName}</code>
                                    </CopyButton>
                                </Td>
                                <Td>{description}</Td>
                            </Tr>
                        );
                    })}
                </tbody>
            </Table>
        </React.Fragment>
    );
};

export {ClassCategory};
