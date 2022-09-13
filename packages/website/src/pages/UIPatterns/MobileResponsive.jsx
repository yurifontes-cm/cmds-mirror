import React, {useEffect, useState} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {CloseIcon} from '@cmds/icon';
import {Link} from 'react-router-dom';

const MobileResponsive = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Mobile Responsive Layouts`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Mobile Responsive Layouts"
                introduction="A collection of common mobile layout patterns in the app"
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Main page with navigation</h2>}
                        id="menu-mobile"
                    />
                    <p>
                        This is the pattern for the main page with sub-navigation. It is the mobile version of a{' '}
                        <Link to="/ui-patterns/layout#sidebar-layout">sidebar layout</Link>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export {MobileResponsive};
