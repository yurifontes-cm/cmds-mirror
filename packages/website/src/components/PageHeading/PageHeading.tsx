import React, {useEffect, useState} from 'react';
import './PageHeading.css';
import {InfoTip} from '../InfoTip';
import {ComponentStatusLabel} from '../ComponentStatusLabel';

interface PageHeadingProps {
    title: string;
    introduction?: React.ReactNode;
    status?: string;
}

const getStatusDescription = (componentStatus: string) => {

    const experimentalText = 'Still undergoing testing and reviewing. Use with caution, as there may be bugs in functionality or appearance. Expect frequent package updates.';

    switch (componentStatus) {
        case 'stable':
            return 'Well supported and safe to use. High chance of already existing in parts of the product.';
        case 'experimental':
           return experimentalText;
        case 'under-review':
            return 'We are reviewing whether or not this should be moved out of CMDS.'
        case 'deprecated':
            return 'No longer supported. Avoid using deprecated components and find an alternative.';
        default:
           return experimentalText;
    }
}

const PageHeading = ({title, introduction, status}: PageHeadingProps) => {
    return (
        <div className="cmds-docs-page-heading">
            <h1 className="cmds-docs-page-heading__title">{title}</h1>
            {status && (
                <div className="cmds-docs-page-heading__status">
                    <InfoTip
                        id={title}
                        infoTipSlot={<span>{getStatusDescription(status)}</span>}
                        infoTipTrigger={
                            <ComponentStatusLabel status={status} />
                        }
                        width={350}
                    />
                </div>
            )}
            {introduction && <div className="cmds-docs-page-heading__introduction">{introduction}</div>}
        </div>
    );
};

export {PageHeading};
