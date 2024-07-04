import React, {useState, useEffect} from 'react';
import './Layout.css';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {LayoutCmNavigation} from './Layout/LayoutCmNavigation';
import {LayoutPageWrapper} from './Layout/LayoutPageWrapper';
import {LayoutPageHeader} from './Layout/LayoutPageHeader';
import {LayoutPageContent} from './Layout/LayoutPageContent';
import {LayoutSidebar} from './Layout/LayoutSidebar';
import {LayoutFocusHeader} from './Layout/LayoutFocusHeader';
import {LayoutCenterColumn} from './Layout/LayoutCenterColumn';
import {LayoutCards} from './Layout/LayoutCards';
import {
    LayoutPagePrimaryButton,
    LayoutPageTitle,
    LayoutCardItem,
    LayoutExample,
    LayoutSpacing,
    LayoutContent,
} from '../../components/LayoutExample';
import {ActionButton, ActionButtonLayout} from '../../components/ActionButton';
import {EyeIcon, EyeOffIcon} from '../../components/Icon';
import {HeadingWithLink} from '../../components/HeadingLink';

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

            <Spacing top="32" bottom="32">
                <Spacing below="16">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Sidebar layout</h2>}
                        id="sidebar-layout"
                    />
                </Spacing>
                <Spacing between="16">
                    <p style={{maxWidth: '736px'}}>
                        The sidebar layout is used for overview listing pages of data. It consists of a main content
                        area with sidebar, a primary action button, a heading and subtitle, and a table with data.
                    </p>

                    <p style={{maxWidth: '736px'}}>
                        The main content area is flexible, while the sidebar has a 173px width. The page outside of the
                        wrapping content has a maximum width of 1600px and is centered horizontally.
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

                <LayoutExample>
                    <LayoutCmNavigation />

                    <LayoutPageWrapper
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    id="wrapper_a"
                                    isActive={isMainLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                    styles={{color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                />
                                <LayoutSpacing
                                    id="wrapper_b"
                                    isActive={isMainLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                    styles={{color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                />
                            </React.Fragment>
                        }>
                        <LayoutPageHeader
                            guideSlot={
                                <React.Fragment>
                                    <LayoutSpacing
                                        id="header_a"
                                        isActive={isMainLayoutSpacingActive}
                                        height="var(--cmds-docs-layout-scaled-48)"
                                        width="100%"
                                        text="48"
                                        styles={{borderLeft: '0', borderRight: '0', color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                    />
                                    <LayoutSpacing
                                        id="header_b"
                                        isActive={isMainLayoutSpacingActive}
                                        top="auto"
                                        bottom="0px"
                                        height="var(--cmds-docs-layout-scaled-48)"
                                        width="100%"
                                        text="48"
                                        styles={{borderLeft: '0', borderRight: '0', color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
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
                                        id="sidebar"
                                        isActive={isMainLayoutSpacingActive}
                                        height="100%"
                                        width="100%"
                                        text="173"
                                        styles={{borderTop: '0', borderLeft: '0', borderRight: '0', color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                    />
                                }
                            />

                            <LayoutContent
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            id="content_a"
                                            isActive={isMainLayoutSpacingActive}
                                            height="100%"
                                            width="var(--cmds-docs-layout-scaled-32)"
                                            text="32"
                                            styles={{borderTop: '0'}}
                                        />
                                        <LayoutSpacing
                                            id="content_b"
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

            <Spacing top="48" bottom="32">
                <Spacing below="16">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Focus task layout</h2>}
                        id="focus-task-layout"
                    />
                </Spacing>
                <Spacing between="16">
                    <p style={{maxWidth: '736px'}}>
                        Focus-task pages are used to guide users through complex or multi-step tasks without the
                        distraction of primary/secondary/tertiary navigation menus that could lead them away.
                    </p>
                    <p style={{maxWidth: '736px'}}>
                        The focus-task layout features a full-width navigation bar at the top of the page, with a
                        primary action button to proceed. The rest of the content is flexible.
                    </p>
                </Spacing>
                <Spacing top="16" bottom="16">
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
                                    id="focus_header_a"
                                    isActive={isFocusLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                    styles={{color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                />
                                <LayoutSpacing
                                    id="focus_header_b"
                                    isActive={isFocusLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                    styles={{color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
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
                            <div style={{color: '#000'}}>Back</div>
                            <LayoutPagePrimaryButton />
                        </div>
                    </LayoutFocusHeader>
                    <LayoutPageWrapper
                        guideSlot={
                            <React.Fragment>
                                <LayoutSpacing
                                    id="focus_wrapper_a"
                                    isActive={isFocusLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                    styles={{color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                />
                                <LayoutSpacing
                                    id="focus_wrapper_b"
                                    isActive={isFocusLayoutSpacingActive}
                                    right="0px"
                                    left="auto"
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                    styles={{color: 'var(--cmds-docs-layout-example-inverse-text-color)'}}
                                />
                            </React.Fragment>
                        }>
                        <LayoutPageContent>
                            <LayoutContent
                                guideSlot={
                                    <React.Fragment>
                                        <LayoutSpacing
                                            id="focus_layout_content"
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

            <Spacing top="48" bottom="48">
                <Spacing below="16">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Tube layout</h2>}
                        id="tube-layout"
                    />
                </Spacing>
                <Spacing between="16">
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

                <Spacing bottom="32" top="8">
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
                                    id="tube_wrapper_a"
                                    isActive={isCenterLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    id="tube_wrapper_b"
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
                                            id="tube_content_a"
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

            <Spacing top="48" bottom="48">
                <Spacing below="16">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Card layout</h2>}
                        id="card-layout"
                    />
                </Spacing>
                <Spacing between="16">
                    <p style={{maxWidth: '736px'}}>
                        The card layout exists to display equally weighted items in a visual manner, such as showing
                        campaigns or template thumbnails. It is designed to show 4 items on a large enough screen and
                        collapse to less items on a much smaller screen.
                    </p>
                    <p style={{maxWidth: '736px'}}>
                        This layout is not flexible, has gutters of 48px, while items themselves are 300px in width.
                    </p>
                </Spacing>

                <Spacing bottom="32" top="8">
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
                                    id="card_wrapper_a"
                                    isActive={isCardLayoutSpacingActive}
                                    height="100%"
                                    width="var(--cmds-docs-layout-scaled-48)"
                                    text="48"
                                />
                                <LayoutSpacing
                                    id="card_wrapper_b"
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
                                            id="card_content_a"
                                            isActive={isCardLayoutSpacingActive}
                                            height="100%"
                                            width="var(--cmds-docs-layout-scaled-48"
                                            text="48"
                                            right="auto"
                                            left="226px"
                                        />
                                        <LayoutSpacing
                                            id="card_content_b"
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
