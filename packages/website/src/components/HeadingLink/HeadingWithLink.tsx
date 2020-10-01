import React from 'react';
import {Link} from 'react-router-dom';
import {LinkIcon} from '../Icon/LinkIcon';

interface HeadingLinkProps {
    id: string;
    component: React.ReactNode;
}

const HeadingWithLink = ({component, id}: HeadingLinkProps) => {
    const componentProps = (component as React.ReactElement).props;

    return React.cloneElement(
        component as any,
        {
            ...componentProps,
            id,
            className: `cmds-docs-linked-heading${componentProps.className ? ' ' + componentProps.className : ''}`
        },
        <React.Fragment>
            <Link className="cmds-docs-action-button cmds-docs-linked-heading-icon" to={`#${id}`}>
                <LinkIcon />
            </Link>
            {React.Children.map(componentProps.children, (c) => c)}
        </React.Fragment>
    );
};

export {HeadingWithLink};
