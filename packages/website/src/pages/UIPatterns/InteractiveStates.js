import React, {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';

import {HoverStateButtonExample} from './InteractiveStatesExamples/HoverStateButtonExample';
import {HoverStateExample} from './InteractiveStatesExamples/HoverStateExample';
import {StateInputExample} from './InteractiveStatesExamples/StateInputExample';
import {FocusStateExample} from './InteractiveStatesExamples/FocusStateExample';
import {FocusStateButtonExample} from './InteractiveStatesExamples/FocusStateButtonExample';
import {SelectedStateExample} from './InteractiveStatesExamples/SelectedStateExample';

import {CombinedFocusHoverStateExample} from './InteractiveStatesExamples/CombinedFocusHoverStateExample';
import {CombinedActiveFocusStateExample} from './InteractiveStatesExamples/CombinedActiveFocusStateExample';
import {SelectedHoverStateExample} from './InteractiveStatesExamples/SelectedHoverStateExample';

import './InteractiveStates.scss';

const InteractiveStates = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Interactive states`;
    }, []);

    return (
        <div>
            <PageHeading
                title="Interactive states"
                introduction={
                    <p>
                        States such as hover and focus states give the
                        user visual feedback when they interact with an element.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <p>All CMDS components include states. Visual feedback is important for the user so that they know
                    that there is a response to their action and so that they can identify where they are on a page.
                    </p>
                    <p>These guidelines have been put together to help you create states for elements or components
                    outside of CMDS. Some general guidelines include:</p>
                    <ul>
                        <li>Choose <Link to="/foundation/color">colors</Link> that exist in CMDS</li>
                        <li>Avoid blue for states that are not the focus state</li>
                        <li>Only apply rounded corners if the element itself has rouned corners</li>
                        <li>Treat all states differently and understand that they can also combine
                        (two of them present at the same time, e.g. focus &amp; hover; hover &amp; active)</li>
                    </ul>
                    <p>Continue reading for more details on each of the different states.</p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Hover state</h2>}
                        id="hover"
                    />
                    <ul>
                        <li>A subtle change, such as a change in background color</li>
                        <li>The change should be enough to indicate that the element is interactive</li>
                        <li>Colors should not be too dark – darker colors are a better option
                        for <Link to="/ui-patterns/states/#selected">selected states</Link></li>
                        <li>Corners are generally rounded if the element is not enclosed in something else,
                        e.g. <Link to="/components/drinks-menu/">DrinksMenu</Link> close button</li>
                        <li>Corners are sharp when they are contained in another piece of UI, e.g. buttons
                        in <Link to="/components/action-bar/">ActionBar</Link></li>
                    </ul>
                    <Spacing top="32" between="48" bottom="16">
                        <HoverStateButtonExample />
                        <HoverStateExample />
                        <StateInputExample id="hover-input" caption="The input is being hovered over" state="hover" />
                        <StateInputExample id="hover-input-error" caption="The hover state is still applied when the input is in an error state" state="hover-error" />
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Focus state</h2>}
                        id="focus"
                    />
                    <ul>
                        <li>The preferred appearance is a <code>2px</code> blue focus ring</li>
                        <li>If the element has sufficient whitespace around it and is not too close to other UI, a 2px
                        gap matching the background color can be added</li>
                    </ul>
                    <Spacing top="32" between="48" bottom="16">
                        <FocusStateExample />
                        <FocusStateButtonExample />
                        <StateInputExample id="focus-input" caption="The input is focused" state="focus" />
                        <StateInputExample id="focus-invalid-input" caption="The input shows the focus ring even though it is in an invalid state" state="focus-error" />
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Active or selected state</h2>}
                        id="active"
                    />
                    <p>The active state can refer to two possible visuals, the pressed state and the selected state.
                    The selected state is more common.</p>
                    <HeadingWithLink
                        component={<h3>“Pressed”</h3>}
                        id="pressed"
                    />
                    <p>In design terminology, there is a state referred to as a “pressed” state. In CSS this is called
                    “active”, indicated by the <code>:active</code> pseudo class. This pressed state generally only
                    occurs for a brief moment when the user interacts with an element using their pointing device.
                    For this reason, the state may not differ much from the hover state, especially because in the case
                    of a mouse, the user is hovering over the element while it is pressed. The same is true for the
                    focus state, as the user is automatically focused on the element when they press it. Some browsers
                    choose to retain this focus state after the user’s press, until they move their focus elsewhere.
                    </p>
                    <p>The pressed state may be omitted in cases where the hover and focus states are sufficient
                    feedback to the user, or in cases where the element changes to
                    a <Link to="/ui-patterns/states/#selected">selected</Link> state.</p>
                    <p>Common visual changes for pressed state:</p>
                    <ul>
                        <li>A slightly different and darker color to the hover state</li>
                        <li>Using the CSS <code>transform</code> property to shift the element slightly so that it
                        visually looks “pressed”, e.g. <Link to="/components/button/">Button</Link></li>
                    </ul>
                    <HeadingWithLink
                        component={<h3>Selected state</h3>}
                        id="selected"
                    />
                    <p>The difference between the selected state and other states is that the selected state is often
                    associated with a user’s choice. The other states primarily assist in navigation and responding
                    to interaction.</p>
                    <p>The selected state is used for elements that need to visually indicate that they are:</p>
                    <ul>
                        <li>the selected option out of a group of options, such as toggling between list and card view
                        in Campaigns</li>
                        <li>associated with a feature that may be in an active state, such as
                        an <Link to="/components/button/examples?viewCategory=filterButton">FilterButton</Link></li>
                        <li>associated with an item that may be open and can be dismissed, such as
                        an <Link to="/components/inline-dialog?button=inline-dialog-button">InlineDialog</Link> (only
                        when using FilterButton as the trigger)</li>
                    </ul>
                    <Spacing top="32">
                        <SelectedStateExample />
                    </Spacing>
                    <p>The selected state should clearly show the element’s relationship with other elements on the
                    page. For this reason, we choose a dark shade of grey (compared to the hover state).</p>
                    <p>Although blue is often avoided, components such
                    as <Link to="/components/choice/">Choice</Link> use the color blue. The current pattern for blue is
                    that it is used when there are a very large amount of options for the user, and the selected
                    options need to stand out more than the color grey.</p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Combined or mulitple states</h2>}
                        id="combined"
                    />
                    <p>There are some common combinations of states that can occur as a result of mulitple interactions
                    from the user:</p>
                    <ul>
                        <li>focus &amp; hover</li>
                        <li>selected &amp; focus</li>
                    </ul>
                    <p>For these combinations, the recommendation is to define the individual states and ensure that
                    they apply when the two states are present. For example – applying some of the guidelines on this
                    page – an element with focus and hover states will have the blue focus ring as well as a darkened
                    background.</p>
                    <Spacing top="24" between="48" bottom="16">
                        <CombinedFocusHoverStateExample />
                        <CombinedActiveFocusStateExample />
                    </Spacing>
                    <p>One situation where we do <strong>not</strong> follow this recommendation is with input
                    elements. This is because both the hover state and focus state use the area around the input. It
                    is not possible to combine the hover shadow colour and the blue focus ring well, so the focus state
                    takes precedence when the element is both focused and hovered.</p>
                    <Spacing top="24" between="48" bottom="16">
                        <StateInputExample id="input-focus-hover" caption="The focus state applies when the input is
                        both focused and hovered" state="focus" />
                    </Spacing>
                    {/* <React.Fragment>
                        <HeadingWithLink
                            component={<h3>Selected &amp; hover</h3>}
                            id="selected-hover"
                        />
                        <p>In the case of a selected element, a hover state is rarely applied. The selected state is
                        important for the context it is in, and a hover state can cause confusion when hovering other
                        elements in close proximity. The element will usually have its dark background and we rely on the
                        pointer cursor as feedback for a mouse, and the focus ring will still be present for keyboard users.
                        </p>
                        <Spacing top="24">
                            <SelectedHoverStateExample />
                        </Spacing>
                    </React.Fragment> */}
                </div>
            </div>
        </div>
    );
};

export {InteractiveStates};
