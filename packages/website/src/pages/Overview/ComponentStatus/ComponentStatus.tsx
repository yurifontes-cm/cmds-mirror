import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {InfoTip} from '../../../components/InfoTip';
import {ComponentStatusLabel} from '../../../components/ComponentStatusLabel';
import {docs} from '../../../data/docs';
import {GithubIcon} from '../../../components/Icon';

const sortComponents = (componentList: any) =>
    componentList.concat().sort((a: any, b: any) => (a.name < b.name ? -1 : 1));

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
                        <Th width="10%">Source</Th>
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
                        .map((component: any) => {
                            const getStatusDescription = (status: string) => {
                                let statusDescription = '';

                                switch (status) {
                                    case 'stable':
                                        statusDescription =
                                            'Well supported and safe to use. High chance of already existing in parts of the product.';
                                        break;
                                    case 'experimental':
                                        statusDescription =
                                            'Still undergoing testing and reviewing. Use with caution, as there may be bugs in functionality or appearance. Expect frequent package updates.';
                                        break;
                                    case 'under-review':
                                        'We are reviewing whether or not this should be moved out of CMDS.'
                                    case 'deprecated':
                                        statusDescription =
                                            'No longer supported. Avoid using deprecated components and find an alternative.';
                                        break;
                                }

                                return statusDescription;
                            };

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
                                    <Td verticalAlign="top">
                                        <InfoTip
                                            id={component.folderName}
                                            infoTipSlot={<span>View source on Github</span>}
                                            infoTipTrigger={
                                                <a
                                                    style={{boxShadow: 'none'}}
                                                    href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${component.folderName}`}>
                                                    <GithubIcon />
                                                </a>
                                            }
                                        />
                                    </Td>
                                </Tr>
                            );
                        })}
                </tbody>
            </Table>
        </div>
    );
};

export {ComponentStatus};
