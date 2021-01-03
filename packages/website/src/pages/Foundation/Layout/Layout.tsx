import React, {useState, useEffect} from 'react';
import './Layout.css';
import {PageHeading} from '../../../components/PageHeading';
import {Spacing} from '@cmds/spacing';
import {LayoutExample} from './LayoutExample';
import {LayoutCmNavigation} from './LayoutCmNavigation';
import {LayoutPageWrapper} from './LayoutPageWrapper';
import {LayoutPageHeader} from './LayoutPageHeader';
import {LayoutPageContent} from './LayoutPageContent';
import {LayoutSidebar} from './LayoutSidebar';
import {LayoutContent} from './LayoutContent';
import {LayoutPagePrimaryButton} from './LayoutPagePrimaryButton';
import {LayoutPageTitle} from './LayoutPageTitle';
import {LayoutSpacing} from './LayoutSpacing';
import {LayoutCardItem} from './LayoutCardItem';
import {LayoutFocusHeader} from './LayoutFocusHeader';
import {LayoutCenterColumn} from './LayoutCenterColumn';
import {ActionButton} from './ActionButton';
import {ActionButtonLayout} from './ActionButtonLayout';
import {EyeIcon, EyeOffIcon} from '../../../components/Icon';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {LayoutCards} from './LayoutCards';

const Layout = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Layout';
    }, []);

    const [isMainLayoutSpacingActive, setMainLayoutSpacingActive] = useState(false);

    const [isFocusLayoutSpacingActive, setFocusLayoutSpacing] = useState(false);

    const [isCardLayoutSpacingActive, setCardLayoutSpacingActive] = useState(false);

    const [isCenterLayoutSpacingActive, setCenterLayoutSpacingActive] = useState(false);

    return (
        <div>
            <PageHeading
                title="Layout"
                introduction="A layout is a structural template to maintain consistency across our application by defining different sections and use cases for different visual compositions."
            />

            <Spacing top="medium" bottom="medium">
                <Spacing below="small">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Sidebar layout</h2>}
                        id="sidebar-layout"
                    />
                </Spacing>
                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        The sidebar layout is used for overview listing pages of data. It consists of a main content
                        area with sidebar, a primary action button, a heading and subtitle, and a table with data.
                    </p>

                    <p style={{maxWidth: '736px'}}>
                        The main content area is flexible, while the sidebar has a 173px width. The page outside of the
                        wrapping content has a maximum width of 1600px and is centered horizontally.
                    </p>
                </Spacing>
                <Spacing top="tiny" bottom="small">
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

                <LayoutExample>
                    <LayoutCmNavigation />

                    <LayoutPageWrapper
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    isActive={isMainLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    isActive={isMainLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                            </React.Fragment>
                        }>
                        <LayoutPageHeader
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
                            <LayoutPageTitle />
                            <LayoutPagePrimaryButton />
                        </LayoutPageHeader>
                        <LayoutPageContent>
                            <LayoutSidebar
                                guideSlot={
                                    <LayoutSpacing
                                        isActive={isMainLayoutSpacingActive}
                                        height="100%"
                                        width="100%"
                                        text="173"
                                        styles={{borderTop: '0', borderLeft: '0', borderRight: '0'}}
                                    />
                                }
                            />

                            <LayoutContent
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            isActive={isMainLayoutSpacingActive}
                                            height="100%"
                                            width="var(--cmds-docs-layout-scaled-32)"
                                            text="32"
                                            styles={{borderTop: '0'}}
                                        />
                                        <LayoutSpacing
                                            isActive={isMainLayoutSpacingActive}
                                            height="100%"
                                            width="100%"
                                            text="100%"
                                            right="0"
                                            left="auto"
                                            styles={{borderTop: '0', borderRight: '0'}}
                                        />
                                    </React.Fragment>
                                }></LayoutContent>
                        </LayoutPageContent>
                    </LayoutPageWrapper>
                </LayoutExample>
            </Spacing>

            <Spacing top="large" bottom="medium">
                <Spacing below="small">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Focus task layout</h2>}
                        id="focus-task-layout"
                    />
                </Spacing>
                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        Focus-task pages are used to guide users through complex or multi-step tasks without the
                        distraction of primary/secondary/tertiary navigation menus that could lead them away.
                    </p>
                    <p style={{maxWidth: '736px'}}>
                        The focus-task layout features a full-width navigation bar at the top of the page, with a
                        primary action button to proceed. The rest of the content is flexible.
                    </p>
                </Spacing>
                <Spacing top="small" bottom="small">
                    <ActionButtonLayout>
                        Layout guides
                        <ActionButton
                            onClick={() => {
                                setFocusLayoutSpacing(!isFocusLayoutSpacingActive);
                            }}>
                            {isFocusLayoutSpacingActive ? (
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

                <LayoutExample>
                    <LayoutFocusHeader
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    isActive={isFocusLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    isActive={isFocusLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                            </React.Fragment>
                        }>
                        <div
                            style={{
                                display: 'flex',
                                minHeight: '3rem',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}>
                            <div>Back</div>
                            <LayoutPagePrimaryButton />
                        </div>
                    </LayoutFocusHeader>
                    <LayoutPageWrapper
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    isActive={isFocusLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    isActive={isFocusLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                            </React.Fragment>
                        }>
                        <LayoutPageContent>
                            <LayoutContent
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            isActive={isFocusLayoutSpacingActive}
                                            height="100%"
                                            width="100%"
                                            text="100%"
                                            right="0"
                                            left="auto"
                                            styles={{borderTop: '0', borderRight: '0'}}
                                        />
                                    </React.Fragment>
                                }></LayoutContent>
                        </LayoutPageContent>
                    </LayoutPageWrapper>
                </LayoutExample>
            </Spacing>

            <Spacing top="large" bottom="large">
                <Spacing below="small">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Tube layout</h2>}
                        id="tube-layout"
                    />
                </Spacing>
                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        The tube layout is used to provide a distraction-free way to complete a task and is often paired
                        with a focus task layout, or standalone. It's ideal for providing a flexible column that could
                        be responsive down to a smaller device.
                    </p>
                    <p style={{maxWidth: '736px'}}>
                        This layout is centered horizontally and has two variants, a maximum of 744px, or a maximum of
                        1400px.
                    </p>
                </Spacing>

                <Spacing bottom="medium" top="tiny">
                    <ActionButtonLayout>
                        Layout guides
                        <ActionButton
                            onClick={() => {
                                setCenterLayoutSpacingActive(!isCenterLayoutSpacingActive);
                            }}>
                            {isCenterLayoutSpacingActive ? (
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

                <LayoutExample>
                    <LayoutPageWrapper
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    isActive={isCenterLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    isActive={isCenterLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                            </React.Fragment>
                        }>
                        <LayoutPageContent>
                            <LayoutContent>
                                <LayoutCenterColumn
                                    guideSlot={
                                        <LayoutSpacing
                                            isActive={isCenterLayoutSpacingActive}
                                            height="100%"
                                            width="100%"
                                            text="744/1400"
                                        />
                                    }
                                />
                            </LayoutContent>
                        </LayoutPageContent>
                    </LayoutPageWrapper>
                </LayoutExample>
            </Spacing>

            <Spacing top="large" bottom="large">
                <Spacing below="small">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Card layout</h2>}
                        id="card-layout"
                    />
                </Spacing>
                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        The card layout exists to display equally weighted items in a visual manner, such as showing
                        campaigns or template thumbnails. It is designed to show 4 items on a large enough screen and
                        collapse to less items on a much smaller screen.
                    </p>
                    <p style={{maxWidth: '736px'}}>
                        This layout is not flexible, has gutters of 48px, while items themselves are 300px in width.
                    </p>
                </Spacing>

                <Spacing bottom="medium" top="tiny">
                    <ActionButtonLayout>
                        Layout guides
                        <ActionButton
                            onClick={() => {
                                setCardLayoutSpacingActive(!isCardLayoutSpacingActive);
                            }}>
                            {isCardLayoutSpacingActive ? (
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

                <LayoutExample>
                    <LayoutPageWrapper
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    isActive={isCardLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    isActive={isCardLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                            </React.Fragment>
                        }>
                        <LayoutPageContent>
                            <LayoutContent
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            isActive={isCardLayoutSpacingActive}
                                            height="100%"
                                            width="var(--cmds-docs-layout-scaled-48"
                                            text="48"
                                            right="auto"
                                            left="226px"
                                        />
                                        <LayoutSpacing
                                            isActive={isCardLayoutSpacingActive}
                                            height="var(--cmds-docs-layout-scaled-48"
                                            width="100%"
                                            text="48"
                                            right="0"
                                            left="0"
                                            top="283px"
                                            styles={{borderLeft: '0', borderRight: '0'}}
                                        />
                                    </React.Fragment>
                                }>
                                <LayoutCards>
                                    <div>
                                        <LayoutCardItem />
                                    </div>
                                    <div>
                                        <LayoutCardItem />
                                    </div>
                                    <div>
                                        <LayoutCardItem />
                                    </div>
                                    <div>
                                        <LayoutCardItem />
                                    </div>
                                    <div>
                                        <LayoutCardItem />
                                    </div>
                                </LayoutCards>
                            </LayoutContent>
                        </LayoutPageContent>
                    </LayoutPageWrapper>
                </LayoutExample>
            </Spacing>
        </div>
    );
};

export {Layout};
