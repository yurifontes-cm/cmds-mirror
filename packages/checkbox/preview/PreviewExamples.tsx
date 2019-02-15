import React, {Component} from 'react';
import {Checkbox, CheckboxGroup} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => <Checkbox id="book-copy" label="Please send me a copy of the book" />
    },
    {
        name: 'Multi line',
        component: () => (
            <div
                style={{
                    width: '15rem'
                }}
            >
                <Checkbox
                    id="lyrics"
                    label="You said love is a lie, it will stay lest you try, you said I don’t love you that’s not true"
                />
            </div>
        )
    },
    {
        name: 'Hide label',
        component: () => <Checkbox id="book-copy2" label="Please send me a copy of the book" hideLabel={true} />
    },
    {
        name: 'Disabled',
        component: () => <Checkbox disabled={true} id="disabled" label="Disabled checkbox" />
    },
    {
        name: 'Pre-checked and disabled',
        component: () => <Checkbox checked={true} disabled={true} id="checked" label="Bring me tacos" />
    },
    {
        name: 'Invalid with message',
        component: () => (
            <React.Fragment>
                <Checkbox
                    errorMessage="Sorry, but that is not a valid move in Chess"
                    id="invalid"
                    isInvalid={true}
                    label="You cannot do that"
                />
                <Checkbox
                    errorMessage="Sorry, but that is not a valid move in Chess"
                    id="invalid"
                    isInvalid={true}
                    label="You cannot do that"
                />
            </React.Fragment>
        )
    },
    {
        name: 'Description',
        component: () => (
            <Checkbox description="A hauntingly beautiful flavour that will melt in your mouth" id="description" label="Chocolate" />
        )
    },
    {
        name: 'Required',
        component: () => (
            <Checkbox
                description="A hauntingly beautiful flavour that will melt in your mouth"
                id="description"
                label="Chocolate"
                required={true}
            />
        )
    },
    {
        name: 'Required star',
        component: () => (
            <Checkbox
                description="A hauntingly beautiful flavour that will melt in your mouth"
                id="description"
                label="Chocolate"
                required={true}
                showRequiredStar={true}
            />
        )
    },
    {
        name: 'Checkbox group',
        component: () => (
            <div>
                <CheckboxGroup
                    id="parent1"
                    label="food selection"
                >
                    <Checkbox id="child1" label="food" defaultChecked={true} />
                    <Checkbox id="child2" label="drinks" defaultChecked={true} />
                    <Checkbox id="child3" label="dessert" defaultChecked={true} />
                </CheckboxGroup>
                <CheckboxGroup
                    id="parent2"
                    label="food selection"
                >
                    <Checkbox id="child4" label="food" defaultChecked={false} />
                    <Checkbox id="child5" label="drinks" defaultChecked={false} />
                    <Checkbox id="child6" label="dessert" defaultChecked={true} />
                </CheckboxGroup>
            </div>
        )
    }
];

export {examples};
