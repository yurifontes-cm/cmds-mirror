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
    data: Data[];
    placeholder?: string;
}

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
class Typeahead extends PureComponent<Props> {

    render() {
        const {data, placeholder} = this.props;

        return (
            <div>
                <Select
                    classNamePrefix="c-tag-selector"
                    closeMenuOnSelect={false}
                    components={animatedComponents}
                    isMulti={true}
                    options={data}
                    placeholder={placeholder}
                />
            </div>
        );
    }
}

export {Typeahead};
