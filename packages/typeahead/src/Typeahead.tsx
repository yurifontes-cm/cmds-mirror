import React, {PureComponent} from 'react';
import Downshift from 'downshift';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Input} from '@cmds/input';

import './Typeahead.scss';

interface Props {
    className?: string;
    errorMessage?: string;
    hideLabel?: boolean;
    isDisabled: boolean;
    isInvalid?: boolean;
    items: string[];
    itemToString: (item: any) => string;
    label: string;
    id: string;
    onChange: (event: React.FormEvent<HTMLElement>) => void;
    onSelect: (event: React.FormEvent<HTMLElement>) => void;
    placeholder?: string;
}

interface DownshiftRenderProps {
    getInputProps: Function;
    getItemProps: Function;
    isOpen: boolean;
    inputValue: string;
    highlightedIndex: number;
}

interface RenderOptions {
    getItemProps: Function;
    highlightedIndex: number;
    inputValue: string;
}

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
class Typeahead extends PureComponent<Props> {
    static propTypes = {
        /** className extension */
        className: PropTypes.string,
        /** Adds validation error text, which is shown under a text input control. Only shown if isInvalid is true. */
        errorMessage: PropTypes.string,
        /** Visually hides the label */
        hideLabel: PropTypes.bool,
        /** Sets whether the typeahead is selectable. Keeps hover state. */
        isDisabled: PropTypes.bool,
        /** Set this to true to notify invalid input. */
        isInvalid: PropTypes.bool,
        /** All the available typeahead options. */
        items: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.object, PropTypes.string])).isRequired,
        /** Used to determine the string value for the selected item (which is used to compute the selectedInput). **/
        itemToString: PropTypes.func,
        /** Text to be displayed above typeahead */
        label: PropTypes.string,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Handler that is called with an object when the item has changed. */
        onChange: PropTypes.func,
        /** Handler that is called with an object when the item has been selected regardless of the previous selectedItem. */
        onSelect: PropTypes.func,
        /** Placeholder text when the input is empty. */
        placeholder: PropTypes.string
    };

    static defaultProps = {
        itemToString: (i: number | null | undefined) => (i === null || i === undefined ? '' : String(i)),
        onChange: () => {},
        onSelect: () => {},
        isDisabled: false,
    };

    renderOptions = ({getItemProps, highlightedIndex, inputValue}: RenderOptions) => {
        const {items, itemToString} = this.props;

        const hasInputValue = (item: string): boolean => !inputValue || item.toLowerCase().includes(inputValue.toLowerCase());

        const filteredItems = items.filter(hasInputValue);

        const optionClass = (isHighlighted: boolean): string =>
            classNames({'cmds-typeahead-option': true, 'cmds-typeahead-option__highlighted': isHighlighted});

        return filteredItems.length === 0 ? (
            <div className={optionClass(false)}>
                No results for <strong>&ldquo;{inputValue}&rdquo;</strong>
            </div>
        ) : (
            <div>
                {filteredItems.map((option: any, index: number) => {
                    const item = itemToString(option);

                    return (
                        <div {...getItemProps({className: optionClass(index === highlightedIndex), item})} key={`items-${index}`}>
                            {item}
                        </div>
                    );
                })}
            </div>
        );
    };

    render() {
        const {className, onChange, onSelect, isDisabled, isInvalid, hideLabel, id, label, errorMessage, placeholder} = this.props;

        return (
            <Downshift defaultHighlightedIndex={0} onChange={onChange} onSelect={onSelect}>
                {({getInputProps, getItemProps, isOpen, inputValue, highlightedIndex}: DownshiftRenderProps) => (
                    <div
                        className={classNames(
                            {
                                'cmds-typeahead': true,
                                'cmds-input__wrapper': true
                            },
                            className
                        )}
                    >
                        <Input
                            {...getInputProps({
                                disabled: isDisabled,
                                errorMessage,
                                id: `typeahead-${id}`,
                                hideLabel,
                                isInvalid,
                                label,
                                placeholder
                            })}
                        />
                        {isOpen ? (
                            <div className="cmds-typeahead-droplist">
                                {this.renderOptions({getItemProps, highlightedIndex, inputValue})}
                            </div>
                        ) : null}
                    </div>
                )}
            </Downshift>
        );
    }
}

export {Typeahead};
