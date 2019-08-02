import React, {Component, PureComponent} from 'react';
import {Checkbox, CheckboxGroup} from '../src';

class CheckboxGroupContainer extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            counter: 0,
        };
    }

    onChange = (activeCheckboxes) => {
        let counter = 0;

        for (let key in activeCheckboxes) {
            activeCheckboxes[key] && counter++;
        }

        this.setState(() => ({
            counter
        }));
    }

    render() {
        const {counter} = this.state;

        return(
            <div>
                <div>
                    <CheckboxGroup
                        id="parent1"
                        label="food selection"
                        onChange={this.onChange}
                    >
                        <Checkbox id="child1" label="food" defaultChecked={true} />
                        <Checkbox id="child2" label="drinks" defaultChecked={true} />
                        <Checkbox id="child3" label="dessert" />
                        <Checkbox id="child4" label="food" defaultChecked={true} />
                        <Checkbox id="child5" label="drinks" defaultChecked={true} />
                        <Checkbox id="child6" label="dessert" />
                        <Checkbox id="child7" label="food" defaultChecked={true} />
                        <Checkbox id="child8" label="drinks" />
                        <Checkbox id="child9" label="dessert" defaultChecked={true} />
                        <Checkbox id="child10" label="dessert" defaultChecked={true} />
                    </CheckboxGroup>
                    <CheckboxGroup
                        id="parent2"
                        label="food selection"
                        onChange={this.onChange}
                    >
                        <Checkbox id="child11" label="food" />
                        <Checkbox id="child12" label="drinks" />
                        <Checkbox id="child13" label="dessert" defaultChecked={true} />
                    </CheckboxGroup>
                </div>
                <br /><br />

                <p>Count {counter}</p>
            </div>
        )
    }
}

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
                    key="a1"
                />
                <Checkbox
                    errorMessage="Sorry, but that is not a valid move in Chess"
                    id="invalid"
                    isInvalid={true}
                    label="You cannot do that"
                    key="a2"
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
        component: () => <div><CheckboxGroupContainer /></div>
    },
];

export {examples};
