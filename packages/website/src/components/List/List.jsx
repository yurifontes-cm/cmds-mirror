import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import './List.scss';

class List extends PureComponent {
    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">List</h1>
                    <p>
                        There are two options for lists: a regular list (bullets), or a numbered list. The two can also be used together for
                        nested lists.
                    </p>
                </div>
                <div>
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Bulleted list</h2>
                        <CodeBlock>
                            {`<ul class="cmds-list">
    <li>List item</li>
</ul>`}
                        </CodeBlock>
                        <h3 className="doc-h3">Example 1</h3>
                        <ul className="c-list">
                            <li>Red</li>
                            <li>Orange</li>
                            <li>Yellow</li>
                            <li>Green</li>
                            <li>Blue</li>
                            <li>Indigo</li>
                            <li>Violet</li>
                        </ul>
                        <h3 className="doc-h3">Example 2</h3>
                        <ul className="c-list">
                            <li>
                                Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken,
                                salami tri-tip tenderloin short ribs short loin jowl.
                            </li>
                            <li>
                                Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta
                                landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage
                                pastrami.
                            </li>
                            <li>
                                Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter spare
                                ribs kielbasa fatback rump shoulder meatball biltong.
                            </li>
                            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
                        </ul>
                    </div>
                </div>
                <div>
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Numbered list</h2>
                        <CodeBlock>
                            {`<ol class="cmds-numbered-list">
    <li>List item</li>
</ol>`}
                        </CodeBlock>
                        <h3 className="doc-h3">Example 1</h3>
                        <ol className="c-numbered-list">
                            <li>Red</li>
                            <li>Orange</li>
                            <li>Yellow</li>
                            <li>Green</li>
                            <li>Blue</li>
                            <li>Indigo</li>
                            <li>Violet</li>
                        </ol>
                        <h3 className="doc-h3">Example 2</h3>
                        <ol className="c-numbered-list">
                            <li>
                                Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken,
                                salami tri-tip tenderloin short ribs short loin jowl.
                            </li>
                            <li>
                                Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta
                                landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage
                                pastrami.
                            </li>
                            <li>
                                Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter spare
                                ribs kielbasa fatback rump shoulder meatball biltong.
                            </li>
                            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
                        </ol>
                    </div>
                </div>
                <div>
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Nested examples</h2>
                        <h3 className="doc-h3">Example 1</h3>
                        <CodeBlock>
                            {`<ul class="cmds-list">
    <li>List item
        <ul class="cmds-list">
            <li>List item</li>
        </ul>
    </li>
</ul>`}
                        </CodeBlock>
                        <ul className="c-list">
                            <li>Red</li>
                            <li>
                                Orange
                                <ul className="c-list">
                                    <li>Tangerine</li>
                                    <li>Peach</li>
                                </ul>
                            </li>
                            <li>
                                Yellow
                                <ul className="c-list">
                                    <li>Lemon</li>
                                </ul>
                            </li>
                            <li>
                                Green
                                <ul className="c-list">
                                    <li>Chartreuse</li>
                                    <li>Emerald</li>
                                    <li>Lime</li>
                                </ul>
                            </li>
                            <li>
                                Blue
                                <ul className="c-list">
                                    <li>Azure</li>
                                    <li>Cobalt</li>
                                    <li>Cerulean</li>
                                </ul>
                            </li>
                            <li>Indigo</li>
                            <li>
                                Violet
                                <ul className="c-list">
                                    <li>Lavender</li>
                                    <li>Mauve</li>
                                    <li>Plum</li>
                                </ul>
                            </li>
                        </ul>
                        <h3 className="doc-h3">Example 2</h3>
                        <CodeBlock>
                            {`<ul class="cmds-list">
    <li>List item
        <ol class="cmds-numbered-list">
            <li>List item
                <ul class="cmds-list">
                    <li>List item</li>
                </ul>
            </li>
        </ol>
    </li>
</ul>`}
                        </CodeBlock>
                        <ul className="c-list">
                            <li>Red</li>
                            <li>
                                Orange
                                <ol className="c-numbered-list">
                                    <li>Amber</li>
                                    <li>Apricot</li>
                                    <li>Champagne</li>
                                    <li>
                                        Coral
                                        <ul className="c-list">
                                            <li>Hex: #FF7F50</li>
                                            <li>RGB: (255, 127, 80)</li>
                                            <li>CMYK: (0, 50, 69, 0)</li>
                                        </ul>
                                    </li>
                                    <li>Flame</li>
                                    <li>Gold</li>
                                    <li>Marigold</li>
                                    <li>Peach</li>
                                    <li>Pumpkin</li>
                                    <li>Rust</li>
                                    <li>
                                        Salmon
                                        <ul className="c-list">
                                            <li>Hex: #FA8072</li>
                                            <li>RGB: (250, 128, 114)</li>
                                            <li>CMYK: (0, 45, 69, 0)</li>
                                        </ul>
                                    </li>
                                    <li>Tangerine</li>
                                </ol>
                            </li>
                            <li>
                                Yellow
                                <ul className="c-list">
                                    <li>Lemon</li>
                                </ul>
                            </li>
                        </ul>
                        <h3 className="doc-h3">Example 3</h3>
                        <CodeBlock>
                            {`<ol class="cmds-numbered-list">
    <li>List item
        <ul class="cmds-list">
            <li>List item</li>
        </ul>
    </li>
</ol>`}
                        </CodeBlock>
                        <ol className="c-numbered-list">
                            <li>
                                Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken,
                                salami tri-tip tenderloin short ribs short loin jowl.
                                <ul className="c-list">
                                    <li>turkey</li>
                                    <li>sausage</li>
                                    <li>short ribs</li>
                                </ul>
                            </li>
                            <li>
                                Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta
                                landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage
                                pastrami.
                            </li>
                            <li>
                                Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter spare
                                ribs kielbasa fatback rump shoulder meatball biltong.
                                <ul className="c-list">
                                    <li>prosciutto</li>
                                    <li>porchetta</li>
                                    <li>spare ribs</li>
                                </ul>
                            </li>
                            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
                        </ol>
                        <h3 className="doc-h3">Example 4</h3>
                        <CodeBlock>
                            {`<ol class="cmds-numbered-list">
    <li>List item
        <ol class="cmds-numbered-list">
            <li>List item</li>
        </ol>
    </li>
</ol>`}
                        </CodeBlock>
                        <ol className="c-numbered-list">
                            <li>
                                Alfa
                                <ol className="c-numbered-list">
                                    <li>One</li>
                                    <li>Two</li>
                                    <li>Three</li>
                                </ol>
                            </li>
                            <li>Bravo</li>
                            <li>Charlie</li>
                            <li>Delta</li>
                            <li>
                                Echo
                                <ol className="c-numbered-list">
                                    <li>Four</li>
                                    <li>Five</li>
                                    <li>Six</li>
                                </ol>
                            </li>
                            <li>Foxtrot</li>
                            <li>Golf</li>
                            <li>Hotel</li>
                            <li>
                                India
                                <ol className="c-numbered-list">
                                    <li>Seven</li>
                                    <li>Eight</li>
                                    <li>Nine</li>
                                </ol>
                            </li>
                            <li>Juliett</li>
                            <li>Kilo</li>
                        </ol>
                    </div>
                </div>
            </div>
        );
    }
}

export {List};
