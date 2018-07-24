import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import uuid from 'uuid';
import {CheckIcon} from '@cmds/icon';
import './RadioPanel.scss';

const isNullOrUndefined = value => value === null || value === undefined;

/**
 * Radio group in panel layout.
 */
class RadioPanel extends PureComponent {
    static propTypes = {
        /** Update the appearance of Radio Panel */
        appearance: PropTypes.oneOf(['compact', 'none']),
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Signals that a radio button is checked. */
        checked: PropTypes.bool,
        /** Add a description. */
        description: PropTypes.string,
        /** Add a name of the control. */
        groupName: PropTypes.string.isRequired,
        /** Add a heading. */
        heading: PropTypes.string.isRequired,
        /** customID, otherwise it will randomly generate */
        id: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'none',
        checked: false,
        id: uuid.v4(),
    };

    constructor(props) {
        super(props);
    }

    render() {
        const {appearance, children, className, description, groupName, heading, id, checked, ...inputProps} = this.props;

        const conditionalProps = {
            ...(!isNullOrUndefined(checked) ? {checked} : {}),
        };

        const classList = classNames(
            {
                'cmds-radio-panel': true,
                [`cmds-radio-panel--${appearance}`]: true,
            },
            className
        );

        return (
            <div className={classList}>
                <input
                    className="cmds-radio-panel__input cmds-g-visuallyhidden"
                    id={id}
                    name={groupName}
                    type="radio"
                    {...conditionalProps}
                    {...inputProps}
                />
                <label className="cmds-radio-panel__label"
                    htmlFor={id}>
                    <h2 className="cmds-radio-panel__heading">{heading}</h2>
                    <p className="cmds-radio-panel__description">{description}</p>
                </label>
                <CheckIcon className="cmds-radio-panel__icon"
                    size="16" />
            </div>
        );
    }
}

export {RadioPanel};
