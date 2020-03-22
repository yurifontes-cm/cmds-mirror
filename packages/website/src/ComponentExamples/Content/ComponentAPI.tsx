import React from 'react';
import {Table, Th, Td} from '@cmds/table';
import ReactMarkdown from 'react-markdown';

const ComponentAPI = (childComponents, folderName, props) => {
    return (
        <React.Fragment>
            <div className="c-props-table">
                <Table id="props-table">
                    <thead>
                        <tr>
                            <Th width="25%" textAlign="left" verticalAlign="center">
                                Name
                            </Th>
                            <Th textAlign="left" verticalAlign="center">
                                Type
                            </Th>
                            <Th width="55%" textAlign="left" verticalAlign="center">
                                Description
                            </Th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(props).map((key, index) => {
                            const {description, defaultValue, required, type, tsType} = props[key];
                            const declaredType = tsType || type;

                            return (
                                <tr key={`tr-${index}`}>
                                    <Td>
                                        <code className="c-props__name">{`${key}`}</code>
                                        {required && <span className="c-props--required">required</span>}
                                    </Td>
                                    <Td>
                                        <span>{declaredType && declaredType.name}</span>
                                    </Td>
                                    <Td style={{width: '40%'}}>
                                        <ReactMarkdown source={description || (tsType && tsType.raw) || ''} />
                                        {defaultValue && (
                                            <div>
                                                <h3 className="doc-props-heading">Default value:</h3>
                                                <code>{defaultValue.value}</code>
                                            </div>
                                        )}
                                        {type && type.name === 'enum' && (
                                            <div>
                                                <h3 className="doc-props-heading">Available values:</h3>
                                                <ul className="doc-props-list">
                                                    {type.value.map((val) => {
                                                        return (
                                                            <li>
                                                                <code>{val.value}</code>
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        )}
                                    </Td>
                                </tr>
                            );
                        })}
                    </tbody>
                </Table>
            </div>
        </React.Fragment>
    );
};

export {ComponentAPI};
