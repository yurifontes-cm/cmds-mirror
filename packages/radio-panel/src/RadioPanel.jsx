import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import uuid from 'uuid';
import {CheckIcon} from '@cmds/icon';
import './RadioPanel.scss';

/**
 * Radio group in panel layout.
 */
class RadioPanel extends PureComponent {
    static propTypes = {
        /** Update the appearance of Radio Panel */
        appearance: PropTypes.string,
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Signals that a radio button is checked by default. */
        defaultChecked: PropTypes.bool,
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
        appearance: 'default',
        defaultChecked: false,
        id: uuid.v4(),
    };

    constructor(props) {
        super(props);
    }

    render() {
        const {
            appearance,
            backgroundColor,
            children,
            className,
            defaultChecked,
            description,
            groupName,
            heading,
            id,
            ...props
        } = this.props;

        const classList = classNames(
            {
                'cmds-radio-panel': true,
                [`cmds-radio-panel--${appearance}`]: true,
            },
            className
        );

        return (
            <div {...props}
                className={classList}
            >
                <input
                    className="cmds-radio-panel__input cmds-g-visuallyhidden"
                    defaultChecked={defaultChecked}
                    id={id}
                    name={groupName}
                    type="radio"
                />
                <label
                    className="cmds-radio-panel__label"
                    htmlFor={id}
                >
                    <h2 className="cmds-radio-panel__heading">{heading}</h2>
                    <p className="cmds-radio-panel__description">{description}</p>
                </label>
                <CheckIcon className="cmds-radio-panel__icon" size="16" />
            </div>
        );
    }
}

export {RadioPanel};
