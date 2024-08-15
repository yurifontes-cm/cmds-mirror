import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {InfoTip} from '../../../components/InfoTip';
import {ComponentStatusLabel} from '../../../components/ComponentStatusLabel';
import {docs} from '../../../data/docs';
import {GithubIcon} from '../../../components/Icon';
import {publicComponentFilter} from '../../../utils';
import './ComponentStatus.css';

const sortComponents = (componentList: any) =>
    componentList.concat().sort((a: any, b: any) => (a.name < b.name ? -1 : 1));

const getStatusDescription = (status: string) => {

    switch (status) {
        case 'stable':
           return 'Well supported and safe to use. High chance of already existing in parts of the product.';
        case 'experimental':
            return 'Still undergoing testing and reviewing. Use with caution, as there may be bugs in functionality or appearance. Expect frequent package updates.';
        case 'under-review':
            return 'We are reviewing whether or not this should be moved out of CMDS.'
        case 'deprecated':
            return 'No longer supported. Avoid using deprecated components and find an alternative.';
        default: return '';
    }
}

const ComponentStatus = () => {
    const components = [...docs];

    useEffect(() => {
        document.title = 'CMDS Website | Component Status';
    }, []);

    const sortedComponents = sortComponents(components);

    return (
        <div className="cmds-docs-styled-links cmds-docs-component-status">
            <PageHeading
                title="Component status"
                introduction="Quick reference for the status and version number of all CMDS components."
            />
            <Table>
                <thead>
                    <Tr>
                        <Th className="cmds-docs-component-status__component">Component</Th>
                        <Th className="cmds-docs-component-status__description">Description</Th>
                        <Th className="cmds-docs-component-status__latest">Latest</Th>
                        <Th className="cmds-docs-component-status__status">Status</Th>
                        {!IS_PUBLIC ? <Th className="cmds-docs-component-status__source" width="10%">Source</Th> : null }
                    </Tr>
                </thead>
                <tbody>
                    {sortedComponents
                        .filter((component: any) => {
                            return !component.isChildComponent;
                        })
                        .filter((component: any) => {
                            return component.displayName !== 'NoOpComponent';
                        })
                        .filter((component: any) => {
                            return IS_PUBLIC ? !publicComponentFilter.includes(component.name) : true;
                        })
                        .map((component: any) => {
                            return (
                                <Tr key={component.folderName}>
                                    <Td className="cmds-docs-component-status__component">
                                        <a href={`/#/components/${component.folderName}`}>{component.name}</a>
                                    </Td>
                                    <Td className="cmds-docs-component-status__description">{component.shortdesc}</Td>
                                    <Td className="cmds-docs-component-status__latest">{component.version}</Td>
                                    <Td className="cmds-docs-component-status__status">
                                        <InfoTip
                                            id={component.folderName}
                                            infoTipSlot={<span>{getStatusDescription(component.status)}</span>}
                                            infoTipTrigger={
                                                <ComponentStatusLabel status={component.status} />
                                            }
                                        />
                                    </Td>
                                    {!IS_PUBLIC ? <Td className="cmds-docs-component-status__source" verticalAlign="top">
                                        <InfoTip
                                            id={component.folderName}
                                            infoTipSlot={<span>View source on Github</span>}
                                            infoTipTrigger={
                                                <a
                                                    style={{boxShadow: 'none'}}
                                                    href={`${GIT_PATH}${component.folderName}`}>
                                                    <GithubIcon />
                                                </a>
                                            }
                                        />
                                    </Td> : null}
                                </Tr>
                            );
                        })}
                </tbody>
            </Table>
        </div>
    );
};

export {ComponentStatus};
