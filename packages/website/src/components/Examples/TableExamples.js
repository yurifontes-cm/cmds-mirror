import React from 'react';
import {Table, Th, Td} from '@cmds/table';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const TableExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th>Table heading</Th>
            <Th>Table heading</Th>
            <Th>Table heading</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="fixed-width"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Fixed table header widths</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="fixed-width">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th widthValue={30} widthUnit="%">Table heading, 30%</Th>
            <Th widthValue={250} widthUnit="px">Table heading, 250px</Th>
            <Th widthValue={10} widthUnit="rem">Table heading, 10rem</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th widthValue={30} widthUnit="%">Table heading, 30%</Th>
                            <Th widthValue={250} widthUnit="px">Table heading, 250px</Th>
                            <Th widthValue={10} widthUnit="rem">Table heading, 10rem</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="left-aligned"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Left-aligned headers</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="left-aligned">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th textAlign="left">Table heading</Th>
            <Th textAlign="left">Table heading</Th>
            <Th textAlign="left">Table heading</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
        <tr>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
            <Td>Table data cell</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th textAlign="left">Table heading</Th>
                            <Th textAlign="left">Table heading</Th>
                            <Th textAlign="left">Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                        <tr>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                            <Td>Table data cell</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="text-centered"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">All text centered</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="text-centered">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th textAlign="center">Table heading</Th>
            <Th textAlign="center">Table heading</Th>
            <Th textAlign="center">Table heading</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
        </tr>
        <tr>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
        </tr>
        <tr>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th textAlign="center">Table heading</Th>
                            <Th textAlign="center">Table heading</Th>
                            <Th textAlign="center">Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                        </tr>
                        <tr>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                        </tr>
                        <tr>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="text-symmetrical"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Symmetrical appearance</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="text-symmetrical">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th textAlign="left">Table heading</Th>
            <Th textAlign="center">Table heading</Th>
            <Th textAlign="right">Table heading</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td textAlign="left">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="right">Table data cell</Td>
        </tr>
        <tr>
            <Td textAlign="left">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="right">Table data cell</Td>
        </tr>
        <tr>
            <Td textAlign="left">Table data cell</Td>
            <Td textAlign="center">Table data cell</Td>
            <Td textAlign="right">Table data cell</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th textAlign="left">Table heading</Th>
                            <Th textAlign="center">Table heading</Th>
                            <Th textAlign="right">Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td textAlign="left">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="right">Table data cell</Td>
                        </tr>
                        <tr>
                            <Td textAlign="left">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="right">Table data cell</Td>
                        </tr>
                        <tr>
                            <Td textAlign="left">Table data cell</Td>
                            <Td textAlign="center">Table data cell</Td>
                            <Td textAlign="right">Table data cell</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="large-amount"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Large amount of text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="large-amount">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th>Table heading</Th>
            <Th>Table heading</Th>
            <Th>Table heading</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td verticalAlign="middle">Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger tongue.</Td>
            <Td verticalAlign="middle">Carrots and beans</Td>
            <Td verticalAlign="middle">Broccoli</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Veggies</Td>
            <Td verticalAlign="middle">Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.</Td>
            <Td verticalAlign="middle">Wagyu beef</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Rice and potatoes</Td>
            <Td verticalAlign="middle">Oranges</Td>
            <Td verticalAlign="middle">Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Green onion</Td>
            <Td verticalAlign="middle">Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto. Venison andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback. Chuck picanha ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola biltong short ribs.</Td>
            <Td verticalAlign="middle">Rib-eye steak</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td verticalAlign="middle">
                                Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball
                                rump shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin
                                landjaeger tongue.
                            </Td>
                            <Td verticalAlign="middle">Carrots and beans</Td>
                            <Td verticalAlign="middle">Broccoli</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Veggies</Td>
                            <Td verticalAlign="middle">
                                Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork
                                short ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick,
                                fatback short ribs prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.
                            </Td>
                            <Td verticalAlign="middle">Wagyu beef</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Rice and potatoes</Td>
                            <Td verticalAlign="middle">Oranges</Td>
                            <Td verticalAlign="middle">
                                Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Green onion</Td>
                            <Td verticalAlign="middle">
                                Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto.
                                Venison andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback.
                                Chuck picanha ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground
                                round jerky capicola biltong short ribs.
                            </Td>
                            <Td verticalAlign="middle">Rib-eye steak</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="vertical"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Vertical alignment in middle</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="vertical">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Table>
    <thead>
        <tr>
            <Th>Table heading</Th>
            <Th>Table heading</Th>
            <Th>Table heading</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td verticalAlign="middle">
                Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump
                shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger
                tongue.
            </Td>
            <Td verticalAlign="middle">Carrots and beans</Td>
            <Td verticalAlign="middle">Broccoli</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Veggies</Td>
            <Td verticalAlign="middle">
                Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short
                ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs
                prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.
            </Td>
            <Td verticalAlign="middle">Wagyu beef</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Rice and potatoes</Td>
            <Td verticalAlign="middle">Oranges</Td>
            <Td verticalAlign="middle">
                Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.
            </Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Green onion</Td>
            <Td verticalAlign="middle">
                Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto. Venison
                andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback. Chuck picanha
                ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola
                biltong short ribs.
            </Td>
            <Td verticalAlign="middle">Rib-eye steak</Td>
        </tr>
    </tbody>
</Table>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Table>
                    <thead>
                        <tr>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td verticalAlign="middle">
                                Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball
                                rump shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin
                                landjaeger tongue.
                            </Td>
                            <Td verticalAlign="middle">Carrots and beans</Td>
                            <Td verticalAlign="middle">Broccoli</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Veggies</Td>
                            <Td verticalAlign="middle">
                                Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork
                                short ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick,
                                fatback short ribs prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.
                            </Td>
                            <Td verticalAlign="middle">Wagyu beef</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Rice and potatoes</Td>
                            <Td verticalAlign="middle">Oranges</Td>
                            <Td verticalAlign="middle">
                                Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Green onion</Td>
                            <Td verticalAlign="middle">
                                Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto.
                                Venison andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback.
                                Chuck picanha ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground
                                round jerky capicola biltong short ribs.
                            </Td>
                            <Td verticalAlign="middle">Rib-eye steak</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </div>
    </React.Fragment>
);

export {TableExamples};
