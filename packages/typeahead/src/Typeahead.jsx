import React from 'react';
import Downshift from 'downshift';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import {Input} from '@cmds/input';

import './Typeahead.scss';

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
class Typeahead extends React.PureComponent {
    static propTypes = {
        /** Visually hides the label */
        hideLabel: PropTypes.bool,
        /** Sets whether the typeahead is selectable. Keeps hover state. */
        isDisabled: PropTypes.bool,
        /** Set this to true to notify invalid input. */
        isInvalid: PropTypes.bool,
        /** All the available typeahead options. */
        items: PropTypes.arrayOf.string,
        /** Used to determine the string value for the selected item (which is used to compute the selectedInput). **/
        itemToString: PropTypes.func,
        /** Text to be displayed above typeahead */
        label: PropTypes.string,
        /** Handler that is called with an object when the item has changed. */
        onChange: PropTypes.func,
        /** Handler that is called with an object when the item has been selected regardless of the previous selectedItem. */
        onSelect: PropTypes.func,
        /** Placeholder text when the input is empty. */
        placeholder: PropTypes.string,
        /** Adds validation error text, which is shown under a text input control. Only shown if isInvalid is true. */
        validationError: PropTypes.string,
    };

    static defaultProps = {
        itemToString: i => (i === null || i === undefined ? '' : String(i)),
    };

    renderOptions = ({getItemProps, highlightedIndex, inputValue}) => {
        const {items} = this.props;
        const filteredItems = items.filter(i => !inputValue || i.toLowerCase().includes(inputValue.toLowerCase()));
        const optionClass = isHighlighted =>
            classNames({'cmds-typeahead-option': true, 'cmds-typeahead-option__highlighted': isHighlighted});

        return filteredItems.length === 0 ? (
            <div className={optionClass(false)}>
                No results for <strong>&ldquo;{inputValue}&rdquo;</strong>
            </div>
        ) : (
            <div>
                {filteredItems.map((item, index) => (
                    <div {...getItemProps({className: optionClass(index === highlightedIndex), item})}
                        key={item}
                    >
                        {item}
                    </div>
                ))}
            </div>
        );
    };

    render() {
        const {onChange, onSelect, isDisabled, isInvalid, hideLabel, label, validationError, placeholder} = this.props;

        return (
            <Downshift defaultHighlightedIndex={0}
                onChange={onChange}
                onSelect={onSelect}
            >
                {({getInputProps, getItemProps, isOpen, inputValue, highlightedIndex}) => (
                    <div className="cmds-typeahead">
                        <Input {...getInputProps({disabled: isDisabled, hideLabel, isInvalid, label, placeholder, validationError})} />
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
