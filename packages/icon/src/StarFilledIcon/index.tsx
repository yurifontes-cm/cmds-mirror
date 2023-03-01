import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class StarFilledIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon fill="none" viewBox="0 0 16 16" {...this.props}>
                <path
                    d="M12.442 15.999a.807.807 0 01-.383-.099l-4.03-2.22-4.064 2.22a.785.785 0 01-.865-.066.878.878 0 01-.327-.843l.77-4.7a.039.039 0 01-.034 0L.25 6.963a.884.884 0 01-.209-.882.83.83 0 01.664-.585L5.21 4.81c.011-.002.021-.009.025-.021L7.25.513C7.413.183 7.694 0 8.011 0s.598.183.738.48l2.015 4.276c.006.01.016.019.026.02l4.506.687a.825.825 0 01.663.585.88.88 0 01-.209.882l-3.256 3.33a.039.039 0 01.033 0l.726 4.733a.88.88 0 01-.327.843.808.808 0 01-.484.163z"
                    fill={color}
                />
            </Icon>
        );
    }
}

export {StarFilledIcon};
/* eslint-disable max-len */
