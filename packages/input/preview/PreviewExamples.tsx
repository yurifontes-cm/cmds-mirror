import React, {Component, useEffect} from 'react';
import {Input} from '../src';
import {Button} from '@cmds/button';
import {SearchIcon, CloseIcon} from '@cmds/icon';
import {Select} from '@cmds/select';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';

const InteractiveExample = ({controlState: exampleState}) => {

    const displayConnectRight: {[key: string]: any} = {
        select: (
            <Select
                defaultValue=""
                label="Suffix"
                hideLabel={true}
                id="name-suffix"
                placeholderText="Choose name suffix...">
                <option>esq.</option>
                <option>B.A.</option>
                <option>B.A., Hons.</option>
                <option>M.A.</option>
                <option>M.Sc.</option>
                <option>M.Eng</option>
                <option>M.D.</option>
                <option>Ph.D.</option>
                <option>D.Phil.</option>
            </Select>
        ),
        button: <Button id="example-input-connect-right">Submit</Button>,
    };

    return (
        <div style={{width: '100%'}}>
            <Input
                id="example-input"
                label="Full name"
                onChange={() => {}}
                {...{
                    connectRight: displayConnectRight[exampleState.connectRight],
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    placeholder: exampleState.hasPlaceholder && 'Philip J. Fry',
                    description:
                        exampleState.hasDescription && 'Supplying all given names is optional',
                    errorMessage: exampleState.isInvalid && 'Please fill in this field',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                    isCounterVisible: exampleState.isCounterVisible,
                    maxLength: exampleState.isCounterVisible && 80,
                    iconSlotLeft: exampleState.iconSlotLeft && <SearchIcon size="16" />,
                    iconSlotRight: exampleState.iconSlotRight && <CloseIcon size="16" />,
                }}
            />
        </div>
    )
}


const controls = [
    {
        name: 'Connect right',
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Select',
                id: 'select',
            },
            {
                name: 'Button',
                id: 'button',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
        ],
    },
    {
        name: 'Icon',
        id: 'icon',
        type: 'options',
        values: [
            {
                name: 'Left position',
                id: 'iconSlotLeft',
            },
            {
                name: 'Right position',
                id: 'iconSlotRight',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
    }
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Default',
        category: 'Default',
        component: () => <Input id="standard" label="Standard input" />,
    },
    {
        name: 'Focused',
        category: 'Default',
        component: () => (
            <Input id="focused" isFocused={true} label="Standard with focus" placeholder="The focus should be here" />
        ),
    },
    {
        name: 'Placeholder',
        category: 'Default',
        component: () => <Input id="placheoleder" label="Standard with placeholder" placeholder="wat" />,
    },
    {
        name: 'Description',
        category: 'Default',
        component: () => <Input id="desc" description={
            <React.Fragment>Write in the input, <a href="https://cmds.campmon.com/">or go to CMDS</a></React.Fragment>
        } label="Standard with description" />,
    },
    {
        name: 'Error',
        category: 'Default',
        component: () => (
            <Input id="errormessage" errorMessage="Uh oh! Spaghettio" isInvalid={true} label="Standard with error" />
        ),
    },
    {
        name: 'Disabled',
        category: 'Default',
        component: () => <Input id="disabled" disabled={true} label="Disabled" />,
    },
    {
        name: 'Label hidden',
        category: 'Default',
        component: () => <Input id="hidelabel" hideLabel={true} label="Hide me!" />,
    },
    {
        name: 'Default',
        category: 'With counter',
        component: () => <Input id="standard" label="Standard input" isCounterVisible={true} maxLength={30} />,
    },
    {
        name: 'Description with initial value',
        category: 'With counter',
        component: () => (
            <Input
                id="desc"
                description="Write in the input"
                isCounterVisible={true}
                maxLength={30}
                label="Standard with description"
                value="This is an initial value"
            />
        ),
    },
    {
        name: 'Description',
        category: 'With counter',
        component: () => (
            <Input
                id="desc"
                description="Write in the input"
                isCounterVisible={true}
                maxLength={30}
                label="Standard with description"
            />
        ),
    },
    {
        name: 'Counter not visible - 30 maxLength',
        category: 'With counter',
        component: () => (
            <Input id="desc" description="Write in the input" maxLength={30} label="Standard with description" />
        ),
    },
    {
        name: 'Default',
        category: 'descriptionAction',
        component: () => (
            <Input
                id="desc-action"
                descriptionAction={
                    <Button appearance="link-secondary">Insert personalization</Button>
                }
                maxLength={30}
                label="Favourite song"
            />
        ),
    },
    {
        name: 'With description',
        category: 'descriptionAction',
        component: () => (
            <Input
                id="desc-action"
                description="Don’t forget to mention the artist"
                descriptionAction={
                    <Button appearance="link-secondary">Insert personalization</Button>
                }
                label="Favourite song"
            />
        ),
    },
    {
        name: 'With counter',
        category: 'descriptionAction',
        component: () => (
            <Input
                id="desc-action"
                description="Don’t forget to mention the artist"
                descriptionAction={
                    <Button appearance="link-secondary">Insert personalization</Button>
                }
                isCounterVisible={true}
                maxLength={200}
                label="Favourite song"
            />
        ),
    },
    {
        name: 'Error',
        category: 'With counter',
        component: () => (
            <Input
                id="errormessage"
                errorMessage="Uh oh! Spaghettio"
                isInvalid={true}
                label="Standard with error"
                isCounterVisible={true}
                maxLength={30}
            />
        ),
    },
    {
        name: 'Error and Button added with connectRight',
        category: 'With counter',
        component: () => (
            <div>
                <Input
                    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
                    id="input-error-connectright"
                    isCounterVisible={true}
                    isInvalid={true}
                    label="Your alias"
                    maxLength={30}
                    required={true}
                    connectRight={<Button>Search</Button>}
                />
            </div>
        ),
    },
    {
        name: 'With icon',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses <code>iconSlotLeft</code>.</p>
                    </Banner>
                    <Input id="searchicon" placeholder="wAOHOH!!" label="Search" iconSlotLeft={<SearchIcon size="16" />} />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'With clickable icon',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses an icon in a button, using <code>iconSlotLeft</code>.</p>
                    </Banner>
                    <Input
                        id="clickable-icon"
                        placeholder="oh hooii!!"
                        label="Search"
                        iconSlotLeft={
                            <Button id="search-button" iconTitle="Search" isIconOnly={true}>
                                <SearchIcon size="16" />
                            </Button>
                        }
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'With icon on right',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses the new <code>iconSlotLeftRight</code>.</p>
                    </Banner>
                    <Input
                        id="searchicon"
                        placeholder="Search"
                        label="Search"
                        iconSlotRight={<SearchIcon size="16" />}
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'Two icons',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses <code>iconSlotLeft</code> and <code>iconSlotRight</code>.</p>
                    </Banner>
                    <Input
                        id="searchicon"
                        placeholder="Search"
                        label="Search"
                        iconSlotLeft={<SearchIcon size="16" />}
                        iconSlotRight={<CloseIcon size="16" />}
                    />
                    <Banner appearance="caution">
                        <p>The example below is just a joke</p>
                    </Banner>
                    <Input
                        id="rainbow"
                        placeholder="double rainbow, what does it mean!"
                        label="double rainbow"
                        iconSlotLeft={<div>🌈</div>}
                        iconSlotRight={<div>🌈</div>}
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'With clickable icon on right',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses an icon in a button, using <code>iconSlotRight</code>.</p>
                    </Banner>
                    <Input
                        id="clickable-icon-right"
                        placeholder="Search"
                        label="Search campaign drafts"
                        iconSlotRight={
                            <Button id="search-button" iconTitle="Search" isIconOnly={true}>
                                <SearchIcon size="16" />
                            </Button>
                        }
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'With icon and hidden label',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses an icon in <code>iconSlotLeft</code> and <code>hideLabel={`{true}`}</code>.</p>
                    </Banner>
                    <Input
                        hideLabel={true}
                        id="searchicon-hidden-label"
                        placeholder="Search the site"
                        label="Search"
                        iconSlotLeft={<SearchIcon size="16" />}
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'With icon and description',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses an icon in <code>iconSlotLeft</code> and a <code>description</code>.</p>
                    </Banner>
                    <Input
                        description="It’s fun to stay at the YMCA"
                        placeholder="wAOHOH!!"
                        id="searchicon-description"
                        label="Search"
                        iconSlotLeft={<SearchIcon size="16" />}
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'With icon and error',
        category: 'With icon',
        component: () => (
            <React.Fragment>
                <Spacing between="large">
                    <Banner>
                        <p>The example below uses an icon in <code>iconSlotLeft</code> and <code>isInvalid={`{true}`}</code> with an <code>errorMessage</code>.</p>
                    </Banner>
                    <Input
                        errorMessage="It’s not fun to stay at the YMCA"
                        isInvalid={true}
                        placeholder="wAOHOH!!"
                        id="searchicon-description"
                        label="Search"
                        iconSlotLeft={<SearchIcon size="16" />}
                    />
                </Spacing>
            </React.Fragment>
        ),
    },
    {
        name: 'Input added with connectRight',
        category: 'connectRight',
        component: () => (
            <div>
                <Input
                    id="input-connectright"
                    label="Your alias"
                    required={true}
                    connectRight={<Input id="yep" label="somelabel" hideLabel={true} />}
                />
            </div>
        ),
    },
    {
        name: 'Input added with connectRight and a div',
        category: 'connectRight',
        component: () => (
            <div>
                <Input
                    id="input-connectright"
                    label="Your alias"
                    required={true}
                    connectRight={<div><Input id="yep" label="somelabel" hideLabel={true} /></div>}
                />
            </div>
        ),
    },
    {
        name: 'Button added with connectRight',
        category: 'connectRight',
        component: () => (
            <div>
                <Input
                    id="input-connectright"
                    label="Your alias"
                    required={true}
                    connectRight={<Button>Search</Button>}
                />
            </div>
        ),
    },
    {
        name: 'Error and Button added with connectRight',
        category: 'connectRight',
        component: () => (
            <div>
                <Input
                    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
                    id="input-error-connectright"
                    isInvalid={true}
                    label="Your alias"
                    required={true}
                    connectRight={<Button>Search</Button>}
                />
            </div>
        ),
    },
    {
        name: 'Select added with connectRight',
        category: 'connectRight',
        component: () => (
            <div>
                <Input
                    id="input-select-connectright"
                    label="Your full name"
                    required={true}
                    connectRight={
                        <Select
                            defaultValue=""
                            hideLabel={true}
                            id="name-suffix"
                            placeholderText="Choose name suffix...">
                            <option>esq.</option>
                            <option>B.A.</option>
                            <option>B.A., Hons.</option>
                            <option>M.A.</option>
                            <option>M.Sc.</option>
                            <option>M.Eng</option>
                            <option>M.D.</option>
                            <option>Ph.D.</option>
                            <option>D.Phil.</option>
                        </Select>
                    }
                />
            </div>
        ),
    },
    {
        name: 'Error and Select added with connectRight',
        category: 'connectRight',
        component: () => (
            <div>
                <Input
                    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
                    id="input-select-error-connectright"
                    isInvalid={true}
                    label="Your full name"
                    required={true}
                    connectRight={
                        <Select
                            defaultValue=""
                            hideLabel={true}
                            id="name-suffix"
                            isInvalid={true}
                            placeholderText="Choose name suffix...">
                            <option>esq.</option>
                            <option>B.A.</option>
                            <option>B.A., Hons.</option>
                            <option>M.A.</option>
                            <option>M.Sc.</option>
                            <option>M.Eng</option>
                            <option>M.D.</option>
                            <option>Ph.D.</option>
                            <option>D.Phil.</option>
                        </Select>
                    }
                />
            </div>
        ),
    },
    {
        name: 'Access DOM of Input',
        category: 'ref',
        component: () => {
            const inputRef = React.createRef();

            useEffect(() => {
                if (!inputRef.current) return;

                console.log('ref', inputRef);
            });

            return <div><Input ref={inputRef} id="standard" label="Check console log for the ref" />
            <button onClick={() => {
                inputRef.current.focus();
            }}>Focus the input</button></div>;
        },
    },
];

export {examples};
