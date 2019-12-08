import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {Table, Th, Td} from '@cmds/table';
import {Spacing} from '@cmds/spacing';
import {docs} from './../../docs';

const sortComponents = (componentList) => componentList.concat().sort((a, b) => (a.name < b.name ? -1 : 1));

class ComponentStatus extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        // const {docs} = this.props;
        const components = [...docs];
        const sortedComponents = sortComponents(components);

        return (
            <div className="c-content">
                <Spacing outsideSize="xx-large">
                    <Spacing childrenSize="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Component status</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Components" />
                            </div>
                        </div>
                        <p className="doc-shortdesc">The following table shows the status of all CMDS components.</p>
                    </Spacing>
                </Spacing>
                <div className="c-section">
                    <Spacing insideVerticalSize="large">
                        <div className="c-props-table">
                            <Table>
                                <thead>
                                    <Th width="20%" textAlign="left">Component</Th>
                                    <Th width="50%" textAlign="left">Description</Th>
                                    <Th width="15%" textAlign="left">Latest</Th>
                                    <Th textAlign="left">Status</Th>
                                </thead>
                                <tbody>
                                    {sortedComponents.filter(component => {
                                        return !component.isChildComponent
                                    })
                                        .map((component) => {
                                            return (
                                                <tr key={component.folderName}>
                                                    <Td className="c-props-table__row-heading">
                                                        <a href={`/#/${component.folderName}`}>{component.name}</a>
                                                    </Td>
                                                    <Td>{component.shortdesc}</Td>
                                                    <Td>
                                                        <a href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${component.folderName}`}>{component.version}</a>
                                                    </Td>
                                                    <Td>
                                                        <span className={`${'c-component-status c-component-status'}--${component.status}`}>
                                                            {component.status === 'under-review' ? 'Under review' : component.status}
                                                        </span>
                                                    </Td>
                                                </tr>
                                            );
                                        })}
                                </tbody>
                            </Table>
                        </div>
                    </Spacing>
                </div>
            </div>
        );
    }
}

export {ComponentStatus};
