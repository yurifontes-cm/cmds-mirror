import React from 'react';
import {Link} from 'react-router-dom';
import {LinkIcon} from '../Icon/LinkIcon';

interface HeadingLinkProps {
    to: string;
}

const HeadingLink = ({to}: HeadingLinkProps) => {
    return (
        <Link className="cmds-docs-action-button cmds-docs-linked-heading-icon" to={to}>
            <LinkIcon />
        </Link>
    );
};

export {HeadingLink};
