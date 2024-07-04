import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {
    MobileLayout,
    MobileLayoutCmNavigation,
    MobileLayoutPageSubtitle,
    MobileLayoutPageTitle,
    MobileLayoutPageWrapper,
    MobileLayoutSubNavigation,
    MobileLayoutPageContent,
    MobileLayoutPageHeader,
} from './MobileLayout';
import {LayoutPagePrimaryButton, LayoutPageTitle, LayoutSpacing, LayoutContent} from '../../components/LayoutExample';
import {ActionButton, ActionButtonLayout} from '../../components/ActionButton';
import {EyeIcon, EyeOffIcon} from '../../components/Icon';

const MobileResponsive = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Mobile Layouts`;
    }, []);

    const [isMainLayoutSpacingActive, setMainLayoutSpacingActive] = useState(false);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Mobile layouts"
                introduction="Our philosophy towards developing for smaller screens, and common patterns for mobile pages."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <Spacing below="16">
                        <HeadingWithLink
                            component={<h2 className="cmds-docs-heading-size-large">Mobile is treated as the companion app</h2>}
                            id="companion-app"
                        />
                    </Spacing>
                    <p>
                        Our approach to smaller screen sizes and developing for mobile devices is that the app is
                        treated as a companion app, not the primary app. We expect that Campaign Monitor customers
                        use a computer or device with a large screen as their primary device, and a mobile device
                        as a supplement to any actions they would normally perform on a computer.
                    </p>
                    <p>
                        Any decisions made about features available on a mobile device should prioritise critical
                        actions that a user may need to perform quickly, such as cancelling a scheduled
                        campaign, or that are important to be able to view, such as recently sent campaigns
                        and campaign reports.
                    </p>
                    <p>
                        Our decisions are also informed by users having already experienced the app from a desktop
                        or a larger screen, so certain assumptions can be made when interactions are translated to
                        a smaller screen. For example, on a small device, an{' '}
                        <Link to="/components/overflow-menu">overflow menu</Link> next to a primary action can be
                        assumed to contain the actions that appear next to the primary action in a{' '}
                        <Link to="/ui-patterns/layout#focus-task-layout">focus task layout</Link> on a desktop.
                    </p>
                    <p>
                        For more details on how we implement media queries, visit
                        the <a href="https://cssguide.campmon.com/#/media-queries">CSS Guide</a>.
                    </p>
                    <Spacing below="16">
                        <HeadingWithLink
                            component={
                                <h2 className="cmds-docs-heading-size-large">
                                    Mobile layout breakpoints
                                </h2>
                            }
                            id="breakpoints"
                        />
                    </Spacing>
                    <p>
                        Some of the common horizontal breakpoints we use are:
                    </p>
                    <ul>
                        <li>601px (roughly large smartphone size)</li>
                        <li>768px (roughly tablet size)</li>
                        <li>960px</li>
                        <li>1024px</li>
                    </ul>
                    <p>
                        At screen sizes below 1024px, we reduce the header items to a hidden menu accessible by a
                        hamburger icon.</p>
                    <p>
                        At screen sizes below 601px, we reduce the subnavigation items to a menu accessible by a
                        full width button.
                    </p>
                    <h3>Padding, spacing, and available space</h3>
                    <p>
                        Padding should be reduced on the sides of a layout as the width of the available screen space
                        decreases. We currently use 48px padding on larger screens and this is reduced to 24px on
                        screen widths below 768px.
                    </p>
                    <p>
                        Although we reduce side padding to buy back horizontal space, it is still important that
                        elements have enough spacing and breathing room. For this reason, it may actually be necessary
                        to increase the padding of boxes and banners on a smaller device. Users are accustomed to
                        scrolling on smaller touch-screen devices, so an element taking up slightly more vertical space
                        on a narrower screen compared to a wider screen is not an issue.
                    </p>
                    <p>
                        It is also recommended to make hit areas proportionally larger to make them more accessible
                        on a smaller device. This can include making buttons and menu items full width. Some of these
                        are built into components such as the <Link to="/components/button/examples?size=full">full
                        size button</Link> or the <Link to="/components/dialog/examples?viewCategory=createdialog">
                        Create dialog</Link>.
                    </p>
                    <p>
                        Beyond these guidelines, we review pages based on their content, and make adjustments where
                        necessary. We continue to follow the approach of mobile as a companion app.
                    </p>
                    <Spacing below="16">
                        <HeadingWithLink
                            component={<h2 className="cmds-docs-heading-size-large">Main mobile layout</h2>}
                            id="main-mobile-layout"
                        />
                    </Spacing>
                    <p>
                        The main mobile layout used is the mobile version of the sidebar layout. It consists of a
                        heading, a primary or secondary action button, a sub-navigation menu button, and a main
                        content area.
                    </p>
                    <Spacing top="8" bottom="16">
                        <ActionButtonLayout>
                            Layout guides
                            <ActionButton
                                onClick={() => {
                                    setMainLayoutSpacingActive(!isMainLayoutSpacingActive);
                                }}>
                                {isMainLayoutSpacingActive ? (
                                    <React.Fragment>
                                        <EyeOffIcon />
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <EyeIcon />
                                    </React.Fragment>
                                )}
                            </ActionButton>
                        </ActionButtonLayout>
                    </Spacing>

                    <MobileLayout>
                        <MobileLayoutCmNavigation />
                        <MobileLayoutPageWrapper
                            guideSlot={
                                <React.Fragment>
                                    <LayoutSpacing
                                        id="mobile_page_wrapper_a"
                                        isActive={isMainLayoutSpacingActive}
                                        height="100%"
                                        width="var(--cmds-docs-layout-scaled-24)"
                                        text="24"
                                    />
                                    <LayoutSpacing
                                        id="mobile_page_wrapper_b"
                                        isActive={isMainLayoutSpacingActive}
                                        right="0px"
                                        left="auto"
                                        height="100%"
                                        width="var(--cmds-docs-layout-scaled-24)"
                                        text="24"
                                    />
                                </React.Fragment>
                            }>
                            <MobileLayoutPageHeader
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            id="mobile_page_header_a"
                                            isActive={isMainLayoutSpacingActive}
                                            height="var(--cmds-docs-layout-scaled-48)"
                                            width="100%"
                                            text="48"
                                            styles={{borderLeft: '0', borderRight: '0'}}
                                        />
                                        <LayoutSpacing
                                            id="mobile_page_header_b"
                                            isActive={isMainLayoutSpacingActive}
                                            top="auto"
                                            bottom="0px"
                                            height="var(--cmds-docs-layout-scaled-48)"
                                            width="100%"
                                            text="48"
                                            styles={{borderLeft: '0', borderRight: '0'}}
                                        />
                                    </React.Fragment>
                                }>
                                <div
                                    style={{
                                        display: 'flex',
                                        gap: '4px',
                                        justifyContent: 'space-between',
                                    }}>
                                    <MobileLayoutPageTitle />
                                    <LayoutPagePrimaryButton />
                                </div>
                                <MobileLayoutPageSubtitle />
                                <MobileLayoutPageSubtitle />
                            </MobileLayoutPageHeader>
                            <MobileLayoutPageContent
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            id="mobile_layout_page_content"
                                            isActive={isMainLayoutSpacingActive}
                                            top="20px"
                                            height="var(--cmds-docs-layout-scaled-24)"
                                            width="100%"
                                            text="24"
                                            styles={{borderLeft: '0', borderRight: '0'}}
                                        />
                                    </React.Fragment>
                                }>
                                <MobileLayoutSubNavigation />
                                <LayoutContent
                                    guideSlot={
                                        <LayoutSpacing
                                            id="layout_content"
                                            isActive={isMainLayoutSpacingActive}
                                            height="100%"
                                            width="100%"
                                            text="100%"
                                            right="0px"
                                            left="0px"
                                            styles={{borderTop: '0', borderRight: '0'}}
                                        />
                                    }></LayoutContent>
                            </MobileLayoutPageContent>
                        </MobileLayoutPageWrapper>
                    </MobileLayout>
                </div>
            </div>
        </div>
    );
};

export {MobileResponsive};
