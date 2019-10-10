import React, {Component} from 'react';
import {Table, Th, Td} from '@cmds/table';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';

const TablePreview = () => (
    <React.Fragment>
        <Table>
            <thead>
                <tr>
                    <Th width="31%" textAlign="left">Campaign</Th>
                    <Th width="29%" textAlign="left">Created</Th>
                    <Th width="20%" textAlign="center">Content</Th>
                    <Th width="20%">Recipients</Th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <Td><a href="#">Keep on Running</a></Td>
                    <Td>Tuesday, 9 July 2019</Td>
                    <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                    <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                </tr>
                <tr>
                    <Td><a href="#">Murder on the Dancefloor</a></Td>
                    <Td>Thursday, 4 July 2019</Td>
                    <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                    <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
                </tr>
                <tr>
                    <Td><a href="#">Why Don’t We Do Something</a></Td>
                    <Td>Thursday, 4 July 2019</Td>
                    <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                    <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
                </tr>
                <tr>
                    <Td><a href="#">Test campaign – 1 July 2019</a></Td>
                    <Td>Monday, 1 July 2019</Td>
                    <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                    <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                </tr>
            </tbody>
        </Table>
    </React.Fragment>
);

export {TablePreview};
