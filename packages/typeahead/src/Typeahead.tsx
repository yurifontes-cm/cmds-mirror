import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';

import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const animatedComponents = makeAnimated();

import './Typeahead.scss';

interface Data {
    label: string;
    value: string;
}

interface Props {
    /** an array of objects with label and value */
    data: Data[];
    /** An optinoal placeholder */
    id: string;
    placeholder?: string;
    /** On change  event to tell you what you selected */
    onChange: (selectedOption: any) => void;
    /** Allows the typeahead to have multiple options selected with tags */
    isMulti?: boolean;
}

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
class Typeahead extends PureComponent<Props> {

    render() {
        const {data, id, placeholder, onChange, isMulti = false} = this.props;

        return (
            <div className={`qa-typeahead-${id}`}>
                <Select
                    className="cmds-typeahead"
                    classNamePrefix="cmds-typeahead"
                    closeMenuOnSelect={true}
                    components={animatedComponents}
                    onChange={onChange}
                    options={data}
                    instanceId={id}
                    isMulti={isMulti}
                    placeholder={placeholder}
                />
            </div>
        );
    }
}

export {Typeahead};
