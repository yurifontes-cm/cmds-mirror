import React from 'react';
import Downshift from 'downshift';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import './Typeahead.scss';

// export const Typeahead = ({children}) => {
//     return <div>{children}</div>;
// };

class Typeahead extends React.PureComponent {
    static propTypes = {
        /** Set this to true to notify invalid input. */
        isInvalid: PropTypes.bool,
        /** Handler that is called with an object when the item has changed. */
        onChange: PropTypes.func,
        /** Handler that is called with an object when the item has been selected regardless of the previous selectedItem. */
        onSelect: PropTypes.func,
        /** Placeholder text when the input is empty. */
        placeholder: PropTypes.string,
        /** Adds validation error text, which is shown under a text input control. Only shown if isInvalid is true. */
        validationError: PropTypes.string,
    };

    renderOptions = ({getItemProps, highlightedIndex, inputValue}) => {
        const {items} = this.props;
        const filteredItems = items.filter(i => !inputValue || i.toLowerCase().includes(inputValue.toLowerCase()));
        const optionClass = isHighlighted => classNames({'c-typeahead-option': true, 'c-typeahead-option__highlighted': isHighlighted});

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
        const {onChange, onSelect, isInvalid, validationError, className, placeholder} = this.props;

        const classList = classNames(
            {
                'c-typeahead': true,
                'is-invalid': isInvalid,
            },
            className
        );

        return (
            <Downshift defaultHighlightedIndex={0}
                onChange={onChange}
                onSelect={onSelect}
            >
                {({getInputProps, getItemProps, isOpen, inputValue, highlightedIndex}) => (
                    <div className="c-typeahead-container">
                        <input {...getInputProps({className: classList, placeholder})} />
                        {isOpen ? (
                            <div className="c-dropdown__overlay">{this.renderOptions({getItemProps, highlightedIndex, inputValue})}</div>
                        ) : null}
                    </div>
                )}
            </Downshift>
        );
    }
}

export {Typeahead};
