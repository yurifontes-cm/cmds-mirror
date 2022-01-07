import React, {useEffect} from 'react';
import {Choice} from '@cmds/choice';
import {Select} from '@cmds/select';
import {Input} from '@cmds/input';
import './ExampleControls.css';

type ControlType = 'union' | 'select' | 'options' | 'input';

export interface ControlValue {
    /**
     * Human readable name for value
     */
    name: string;
    /**
     * Id of prop to emit when changes happen
     */
    id: string;
    /**
     * Predicate function to determine whether this value should be disabled by other values.
     */
    disableRule?: (exampleState: any) => boolean;
    /**
     * Ability to set state extra state in response to a change. Has access to current state and the triggering event.
     */
    enableRule?: (event: React.FormEvent<HTMLInputElement | HTMLSelectElement>, state: any) => {};
    /**
     * Allows us to hide the option based on state.
     */
    hideOption?: (exampleState: any) => boolean;
}

export interface ExampleControl {
    /**
     * Human readable name for control.
     */
    name: string;
    /**
     * Id of prop to emit when changes happen.
     */
    id: string;
    /**
     * Control type: union = radio, options = set of checkboxes, select = select box.
     */
    type: string;
    /**
     * Different values to render for the control.
     */
    values: ControlValue[];
    /**
     * Allows us to hide the group of controls based on state.
     */
    hideGroup?: (exampleState?: any) => void;
    /**
     * Predicate function to determine whether this value should be disabled by other values.
     */
    disableRule?: (exampleState: any) => boolean;
    /**
     * Ability to set state extra state in response to a change. Has access to current state and the triggering event.
     */
    enableRule?: (event: React.FormEvent<HTMLInputElement | HTMLSelectElement>, state: any) => void;
    /**
     * An array of ids of categories/groups that the control is associated with.
     */
    viewCategories?: string[];
    /**
     * An array of ids of subcategories/groups that the control is associated with. This assumes that `viewCategories`
     * is also present and that another level is needed.
     */
    viewSubCategories?: string[];
}

interface ExampleControls {
    /**
     * Controls which tell it whether to render select/checkboxes/radios.
     */
    controls: ExampleControl[];
    /**
     * A state object which you'll be applying changes to.
     */
    exampleState: {[key: string]: any};
    /**
     * Emits changes for a setState.
     */
    onChangeExampleState?: (state: any) => void;
}

const ExampleControls = ({controls, exampleState, onChangeExampleState = () => {}}: ExampleControls) => {
    const onSetProperty = (
        type: string,
        controlId: string,
        enableRule?: (event: React.FormEvent<HTMLInputElement | HTMLSelectElement>, state: any) => {}
    ) => (event: React.FormEvent<HTMLInputElement | HTMLSelectElement>) => {
        const enableRuleState = enableRule ? enableRule(event, exampleState) : {};

        if (type === 'select') {

            const newState = {
                ...exampleState,
                [controlId]: event.currentTarget.value,
            };

            onChangeExampleState({
                ...newState,
                ...enableRuleState,
            });
            return;
        }

        const {currentTarget} = event as React.FormEvent<HTMLInputElement>;

        if (type === 'input') {
            onChangeExampleState({
                ...exampleState,
                [controlId]: currentTarget.value,
                ...enableRuleState,
            });
            return;
        }

        if (type === 'union') {
            onChangeExampleState({
                ...exampleState,
                [controlId]: currentTarget.id,
                ...enableRuleState,
            });
            return;
        }

        if (type === 'options') {
            onChangeExampleState({
                ...exampleState,
                [currentTarget.id]: !exampleState[currentTarget.id],
                ...enableRuleState,
            });
            return;
        }
    };

    return (
        <div
            className="cmds-docs-example-controls qa-example-controls"
            style={{
                background: 'var(--cmds-docs-color-background-panel)',
                borderLeft: '1px solid var(--cmds-docs-color-border-other)',
                padding: '24px',
            }}>
            <h3 style={{fontWeight: 500, paddingBottom: '16px'}}>Configuration</h3>
            <div className="cmds-docs-example-controls__inner">
                {controls.filter((control) => {
                    if (exampleState.viewCategory === undefined || control.viewCategories === undefined) {
                        return control;
                    }

                    const hasViewCategories = control.viewCategories.includes(exampleState.viewCategory);
                    return hasViewCategories;
                }).
                map((control: any, controlIndex: number) => {
                    const {
                        type,
                        name,
                        values,
                        id,
                        viewSubCategories,
                        enableRule: enableRuleControl,
                        disableRule: disableRuleControl,
                        hideGroup = () => false,
                    } = control;

                    const shouldDisplayOptionGroup =
                        type === 'options' &&
                        Object.values(values).some((value: any) => {
                            const shouldHideOption = value.hideOption && value.hideOption(exampleState) === true;
                            return shouldHideOption ? false : true;
                        });

                    const shouldDisplayGroup =
                        viewSubCategories! && viewSubCategories.some((subCategory) => {
                            return Object.values(exampleState).includes(subCategory) ? true : false;
                        });

                    const isControlDisabled = disableRuleControl && disableRuleControl(exampleState);

                    if (shouldDisplayGroup === false || type === 'options' && shouldDisplayOptionGroup === false) {
                        return;
                    }

                    return !hideGroup(exampleState) ? (
                        <div key={controlIndex}>
                            <h4 style={{fontSize: '12px', fontWeight: 500, paddingBottom: '8px'}}>{name}</h4>
                            <div className="cmds-docs-example-controls__items">
                                {type === 'union' && (
                                    <React.Fragment>
                                        {values.map((value: ControlValue, vIndex: number) => {
                                            const {disableRule, enableRule, hideOption} = value;

                                            const isDisabled = disableRule && disableRule(exampleState);
                                            const shouldHideOption = hideOption && hideOption(exampleState);

                                            return (!shouldHideOption) && (
                                                <div key={value.id}>
                                                    <Choice
                                                        label={value.name}
                                                        disabled={isDisabled}
                                                        type="radio"
                                                        checked={exampleState[id] === value.id}
                                                        onChange={onSetProperty(type, id, enableRule)}
                                                        id={value.id}
                                                        name={id}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </React.Fragment>
                                )}
                                {type === 'options' && (
                                    <React.Fragment>
                                        {values.map((value: ControlValue, vIndex: number) => {
                                            const {disableRule, enableRule, hideOption} = value;
                                            const isDisabled = disableRule && disableRule(exampleState);
                                            const shouldHideOption = hideOption && hideOption(exampleState);

                                            return (!shouldHideOption) && (
                                                <div key={value.id}>
                                                    <Choice
                                                        label={value.name}
                                                        disabled={isDisabled}
                                                        type="checkbox"
                                                        checked={exampleState[value.id]}
                                                        onChange={onSetProperty(type, id, enableRule)}
                                                        id={value.id}
                                                        name={id}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </React.Fragment>
                                )}
                                {type === 'select' && (
                                    <React.Fragment>
                                        <Select
                                            disabled={isControlDisabled}
                                            value={exampleState[id] || ''}
                                            hideLabel={true}
                                            label={name}
                                            onChange={onSetProperty(type, id, enableRuleControl)}
                                            id={id}>
                                            {values.map((value: ControlValue, vIndex: number) => {
                                                const {disableRule, hideOption} = value;
                                                const isDisabled = disableRule && disableRule(exampleState);
                                                const shouldHideOption = hideOption && hideOption(exampleState);

                                                return (!shouldHideOption) && (
                                                    <option disabled={isDisabled} key={value.id} value={value.id}>
                                                        {value.name}
                                                    </option>
                                                );
                                            })}
                                        </Select>
                                    </React.Fragment>
                                )}
                                {type === 'input' && (
                                    <React.Fragment>
                                        <Input
                                            id={id}
                                            hideLabel={true}
                                            onChange={onSetProperty(type, id)}
                                            label={name}
                                            value={exampleState[id]}
                                        />
                                    </React.Fragment>
                                )}
                            </div>
                        </div>
                    ) : null;
                })}
            </div>
        </div>
    );
};

export {ExampleControls};
