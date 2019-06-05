import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Checkbox.scss';

interface Props {
    className?: string;
    defaultChecked?: boolean;
    description?: string;
    disabled: boolean;
    errorMessage?: string;
    hideLabel: boolean;
    id: string;
    isInvalid: boolean;
    label: string;
    onChange: Function;
    required: boolean;
    showRequiredStar: boolean;
}
/**
 * A single checkbox form control.
 *
 * A mandatory label is bound to a checkbox control. This means when a control has focus, screen readers will read out its label name. The
 * control will also toggle when its label is clicked.
 *
 * ## Accessibility
 *
 * `aria-describedby` is used to indicate the IDs of the elements that describe the object for
 * **Invalid with error message** and **With description** checkboxes.
 *
 * Furthermore, `aria-invalid` is used for **Invalid with error message**
 * to indicate that the value entered into an input field does not conform to the format expected by the application.
 */

class Checkbox extends PureComponent<Props & React.HTMLProps<HTMLInputElement>, {}> {
    static propTypes = {
        /**
         * Allows the user to extend the classes of the input.
         */
        className: PropTypes.string,
        /**
         * Signals that the checkbox is checked by default.
         */
        defaultChecked: PropTypes.bool,
        /**
         * Adds text under a checkbox control to further explain its purpose.
         */
        description: PropTypes.string,
        /**
         * Signals that the checkbox is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Sets the error message, dependent on `isInvalid`.
         */
        errorMessage: PropTypes.string,
        /**
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals that the input is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * A label that clearly describes a checkbox control.
         */
        label: PropTypes.string.isRequired,
        /**
         * Primary action for the component.
         */
        onChange: PropTypes.func.isRequired,
        /**
         * Signals that the checkbox is required.
         */
        required: PropTypes.bool,
        /**
         * Display the required star. If `required` prop is true, this prop will be true too.
         */
        showRequiredStar: PropTypes.bool
    };

    static defaultProps = {
        disabled: false,
        hideLabel: false,
        isInvalid: false,
        showRequiredStar: false,
        required: false
    };

    render() {
        const {
            className,
            description,
            disabled,
            errorMessage,
            hideLabel,
            id,
            isInvalid,
            label,
            required,
            showRequiredStar,
            ...props
        } = this.props;

        return (
            <div
                className={classNames(
                    {
                        'cmds-checkbox': true
                    },
                    className
                )}
                key={id}
            >
                <div className="cmds-checkbox__inner">
                    <input
                        aria-describedby={description || isInvalid ? `${id}-helper` : undefined}
                        aria-invalid={isInvalid || undefined}
                        aria-required={required}
                        className={classNames({
                            'cmds-checkbox-control': true,
                            'is-invalid': isInvalid,
                            [`qa-input-${id}`]: true
                        })}
                        disabled={disabled}
                        id={id}
                        required={required}
                        type="checkbox"
                        {...props}
                    />
                    <label
                        className={classNames({
                            'cmds-checkbox-label': true,
                            'cmds-g-break-word': true,
                            'cmds-g-visuallyhidden': hideLabel
                        })}
                        htmlFor={id}
                    >
                        {label}
                    </label>
                    {Boolean(required && showRequiredStar) && (
                        <span className="cmds-checkbox__required-star cmds-checkbox-help-text--error"> *</span>
                    )}
                </div>
                {Boolean(description || isInvalid) && (
                    <div
                        className={classNames({
                            'cmds-checkbox-help-text': true,
                            'cmds-checkbox-help-text--error': isInvalid
                        })}
                        id={`${id}-helper`}
                    >
                        {isInvalid ? errorMessage : description}
                    </div>
                )}
            </div>
        );
    }
}

export {Checkbox};
