import React from 'react';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '@cmds/skeleton-loader';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const SkeletonLoaderExamples = () => (
    <React.Fragment>
        <p>Use <code>SkeletonLoaderItem</code> for one item in the component. The default width is 100%, and will take up the full width of the container. A <code>width</code> can be specified as a string.</p>
        <p>To include many items in a row, wrap them in <code>SkeletonLoaderRow</code>. Spacing between items will be automatically applied. Items will adjust to fill the available space of the entire row even if width values do not add up to 100% or are not specified.</p>
        <p>Use as many row and item components as needed.</p>
        <Spacing childrenSize="base">
            <div>
                <h3 className="doc-h3">Single item</h3>
                <SkeletonLoader>
                    <SkeletonLoaderItem />
                </SkeletonLoader>
            </div>
            <div>
                <h3 className="doc-h3">Single item 50%</h3>
                <SkeletonLoader>
                    <SkeletonLoaderItem width="50%" />
                </SkeletonLoader>
            </div>
            <div>
                <h3 className="doc-h3">Multiple items in a row</h3>
                <SkeletonLoader>
                    <SkeletonLoaderRow>
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                    </SkeletonLoaderRow>
                </SkeletonLoader>
            </div>
            <div>
                <h3 className="doc-h3">Full composition</h3>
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
                </SkeletonLoader>
            </div>
            <CodeBlock>
{`<SkeletonLoader>
    <SkeletonLoaderItem />
</SkeletonLoader>

<SkeletonLoader>
    <SkeletonLoaderItem width="50%" />
</SkeletonLoader>

<SkeletonLoader>
    <SkeletonLoaderRow>
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
        <SkeletonLoaderItem width="25%" />
    </SkeletonLoaderRow>
</SkeletonLoader>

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
</SkeletonLoader>`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {SkeletonLoaderExamples};
