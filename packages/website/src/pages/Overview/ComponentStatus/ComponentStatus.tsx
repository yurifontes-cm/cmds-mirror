import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {InfoTip} from '../../../components/InfoTip';
import {ComponentStatusLabel} from '../../../components/ComponentStatusLabel';
import {docs} from '../../../data/docs';
import {GithubIcon} from '../../../components/Icon';
import {publicComponentFilter} from '../../../utils';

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
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Component status"
                introduction="Quick reference for the status and version number of all CMDS components."
            />
            <Table>
                <thead>
                    <Tr>
                        <Th width="20%">Component</Th>
                        <Th>Description</Th>
                        <Th width="10%">Latest</Th>
                        <Th width="15%">Status</Th>
                        {!IS_PUBLIC ? <Th width="10%">Source</Th> : null }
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
                                    <Td>
                                        <a href={`/#/components/${component.folderName}`}>{component.name}</a>
                                    </Td>
                                    <Td>{component.shortdesc}</Td>
                                    <Td>{component.version}</Td>
                                    <Td>
                                        <InfoTip
                                            id={component.folderName}
                                            infoTipSlot={<span>{getStatusDescription(component.status)}</span>}
                                            infoTipTrigger={
                                                <ComponentStatusLabel status={component.status} />
                                            }
                                        />
                                    </Td>
                                    {!IS_PUBLIC ? <Td verticalAlign="top">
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
