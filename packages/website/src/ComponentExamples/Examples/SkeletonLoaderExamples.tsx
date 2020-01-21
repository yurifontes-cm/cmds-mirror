import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '@cmds/skeleton-loader';

interface ComponentProps {
    [key: string]: any;
}

const SkeletonLoaderExamplePreview = ({componentProps}: ComponentProps) => {
    const {composition} = componentProps;

    return (
        <SkeletonLoader>
            {composition === 'single-item' && (
                <SkeletonLoaderItem />
            )}
            {composition === 'single-item-50' && (
                <SkeletonLoaderItem width="50%" />
            )}
            {composition === 'row-multiple' && (
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                </SkeletonLoaderRow>
            )}
            {composition === 'full-composition' && (
                <React.Fragment>
                    <SkeletonLoaderItem width="50%" />
                    <SkeletonLoaderItem width="20%" />
                    <SkeletonLoaderRow>
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                    </SkeletonLoaderRow>
                    <SkeletonLoaderRow>
                        <SkeletonLoaderItem width="30%" />
                        <SkeletonLoaderItem width="30%" />
                        <SkeletonLoaderItem width="20%" />
                        <SkeletonLoaderItem width="20%" />
                    </SkeletonLoaderRow>
                </React.Fragment>
            )}
        </SkeletonLoader>
    );
}

const SkeletonLoaderExamples = () => (
    <React.Fragment>
        <p>Use <code>SkeletonLoaderItem</code> for one item in the component. The default width is 100%, and will take up the full width of the container. A <code>width</code> can be specified as a string.</p>
        <p>To include many items in a row, wrap them in <code>SkeletonLoaderRow</code>. Spacing between items will be automatically applied. Items will adjust to fill the available space of the entire row even if width values do not add up to 100% or are not specified.</p>
        <p>Use as many row and item components as needed.</p>

        <InteractiveExample
            id="skeleton-loader"
            defaultProps={
                {
                    composition: 'full-composition',
                }
            }
            attributesData={
                {
                    'Composition': [
                        {
                            type: 'choice',
                            propName: 'composition',
                            value: 'single-item',
                            displayName: 'Single item',
                        },
                        {
                            type: 'choice',
                            propName: 'composition',
                            value: 'single-item-50',
                            displayName: 'Single item 50%',
                        },
                        {
                            type: 'choice',
                            propName: 'composition',
                            value: 'row-multiple',
                            displayName: 'Multiple items in single row',
                        },
                        {
                            type: 'choice',
                            propName: 'composition',
                            value: 'full-composition',
                            displayName: 'Full composition',
                        },
                    ],
                }
            }
            component={(componentProps) => <SkeletonLoaderExamplePreview {...componentProps} />}
            code={
`// Single item
<SkeletonLoader>
    <SkeletonLoaderItem />
</SkeletonLoader>

// Single item 50%
<SkeletonLoader>
    <SkeletonLoaderItem width="50%" />
</SkeletonLoader>

// Multiple items in a row
<SkeletonLoader>
    <SkeletonLoaderRow>
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
    </SkeletonLoaderRow>
</SkeletonLoader>

// Full composition
<SkeletonLoader>
    <SkeletonLoaderItem width="50%" />
    <SkeletonLoaderItem width="20%" />
    <SkeletonLoaderRow>
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
    </SkeletonLoaderRow>
    <SkeletonLoaderRow>
        <SkeletonLoaderItem width="30%" />
        <SkeletonLoaderItem width="30%" />
        <SkeletonLoaderItem width="20%" />
        <SkeletonLoaderItem width="20%" />
    </SkeletonLoaderRow>
</SkeletonLoader>`
            }
        />
    </React.Fragment>
);

export {SkeletonLoaderExamples};
