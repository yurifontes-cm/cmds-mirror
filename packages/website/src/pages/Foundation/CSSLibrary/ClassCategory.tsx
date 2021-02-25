import React from 'react';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {CopyButton} from '../../../components/CopyButton';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {VisualCssExamples} from './VisualCssExamples';

const ClassCategory = ({id, items, name}) => {
    const VisualExample = VisualCssExamples[id];

    return (
        <React.Fragment>
            <div className="cmds-docs-typography">
                <HeadingWithLink component={<h2>{name}</h2>} id={id} />
            </div>
            <Table>
                <thead>
                    <Tr>
                        <Th width="35%">Class</Th>
                        <Th>Description</Th>
                    </Tr>
                </thead>
                <tbody>
                    {items.map(({description, name: itemName}) => {
                        return (
                            <Tr key={itemName}>
                                <Td>
                                    <CopyButton style={{textAlign: 'left'}}>
                                        <code>{itemName}</code>
                                    </CopyButton>
                                </Td>
                                <Td>{description}</Td>
                            </Tr>
                        );
                    })}
                </tbody>
            </Table>

            {VisualExample ? (
                <div className="cmds-docs-typography">
                    <VisualExample />
                </div>
            ) : null}
        </React.Fragment>
    );
};

export {ClassCategory};
