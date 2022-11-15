import React, {useEffect, useState} from 'react';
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
                    <Spacing between="16">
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
                    </Spacing>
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
                    <Spacing between="16">
                        <p>
                            Some of the common horizontal breakpoints we use are:
                        </p>
                        <ul>
                            <li>520px (roughly small or regular smartphone size)</li>
                            <li>601px (roughly large smartphone size)</li>
                            <li>768px (roughly tablet size)</li>
                            <li>1024px</li>
                        </ul>
                        <p>
                            At screen sizes below 1024px, we reduce the header items to a hidden menu accessible by a
                            hamburger icon.</p>
                        <p>
                            At screen sizes below 601px, we reduce the subnavigation items to a menu accessible by a
                            full width button.
                        </p>
                        <p>
                            Beyond these guidelines, we review pages based on their content, and make adjustments where
                            necessary. We continue to follow the approach of mobile as a companion app.
                        </p>
                    </Spacing>
                    <Spacing below="16">
                        <HeadingWithLink
                            component={<h2 className="cmds-docs-heading-size-large">Main mobile layout</h2>}
                            id="main-mobile-layout"
                        />
                    </Spacing>
                    <Spacing between="16">
                        <p>
                            The main mobile layout used is the mobile version of the sidebar layout. It consists of a
                            heading, a primary or secondary action button, a sub-navigation menu button, and a main
                            content area.
                        </p>
                    </Spacing>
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
                                        isActive={isMainLayoutSpacingActive}
                                        height="100%"
                                        width="var(--cmds-docs-layout-scaled-24)"
                                        text="24"
                                    />
                                    <LayoutSpacing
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
                                            isActive={isMainLayoutSpacingActive}
                                            height="var(--cmds-docs-layout-scaled-48)"
                                            width="100%"
                                            text="48"
                                            styles={{borderLeft: '0', borderRight: '0'}}
                                        />
                                        <LayoutSpacing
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
                                            isActive={isMainLayoutSpacingActive}
                                            height="100%"
                                            width="100%"
                                            text="100%"
                                            right="0"
                                            left="auto"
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
