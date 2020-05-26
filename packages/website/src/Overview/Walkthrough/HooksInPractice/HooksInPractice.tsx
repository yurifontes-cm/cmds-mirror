import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {WalkthroughIntroduction} from '../WalkthroughIntroduction';
import {Codeblock} from '@cmds/codeblock';
import {Highlight} from '../Highlight';

const HooksInPractice = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Hooks in Practice">
                Hooks, we're using them. Here is a handy guide using the various hooks.
            </WalkthroughIntroduction>

            <Spacing top="small" bottom="small">
                <Banner appearance="caution" heading="Work in progress">
                    This article is currently being worked on please ignore or use at your own risk.
                </Banner>
            </Spacing>

            <p>
                React Hooks are tools React provides to help manage state and behaviour in your javascript application.
                This part of the guide will help you use Hooks within your applications, as well as take you through
                some of the gotchas that you can run into.
            </p>

            <Spacing top="medium" bottom="small">
                <h3>useState</h3>
                <p>
                    State is data stored on a per-component basis. When we use useState we get two things: the value
                    stored and a setter. This setter sets the state asynchronously. This is for some performance
                    benefits (see the react docs for more detail). However this can cause some gotchas which we'll talk
                    about in a bit.
                </p>

                <Codeblock>
                    {`const [isLoading, setIsLoading] = useState(false);
    // isLoading <- current state
    // setIsLoading <- setter
    // useState(false) <- we are setting the intial value of isLoading to false
`}
                </Codeblock>

                <p>
                    We can also set the type of the state using <Highlight>{'<type>'}</Highlight> if the type of the
                    state is unclear
                </p>
                <Codeblock>{`const [names, setNames] = useState<{[key as string]: string}>({});`}</Codeblock>
                <h4>Gotchas</h4>
                <p>async state problems in simultaneous promises</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useReducer</h3>
                <p>useReducer is very similar to useState. The main differences are:</p>
                <ol>
                    <li>We have access to the current state inside the reducer</li>
                    <li>We use a dispatcher to perform various actions against that state</li>
                </ol>
                <p>
                    We use the useReducer similar to the use state. However there is a lot more setup involved for a
                    reducer.
                </p>
                <p>
                    First we have to create our reducer. This is usually in a separate file to where you are going to
                    call your reducer. This is to keep each component easier to read.
                </p>

                <p>
                    Below is a typed reducer for a todos app where you can add, update, delete, and complete todos. Have
                    a read through, then we'll break it down a little.
                </p>
                <Codeblock>{`
type Todo = {
    id: string;
    description: string;
    done: boolean;
}

interface TodoState {
    todos: {[key: string]: Todo};
}

export enum TodoAction {
    Init = 'INIT',
    AddTodo = 'ADD_TODO',
    UpdateDescription = 'UPDATE_DESCRIPTION',
    DeleteTodo = 'DELETE_TODO',
    MarkAsDone = 'DONE_TODO',
}

type InitTodosAction = {
    type: TodoAction.Init;
    todos: Todo[];
};

type AddTodoAction = {
    type: TodoAction.AddTodo;
    todo: Todo;
};

type UpdateDescriptionAction = {
    type: TodoAction.UpdateDescription;
    todoId: string;
    description: string;
};

type DeleteAction = {
    type: TodoAction.DeleteTodo;
    todoId: string;
};

type MarkAsDoneAction = {
    type: TodoAction.MarkAsDone;
    todoId: string;
};

type TodoActions = InitTodosAction | AddTodoAction | UpdateDescriptionAction | DeleteAction | MarkAsDoneAction;

export const emailClientsReducer: Reducer<TodoState, TodoActions> = (
    state: TodoState,
    action: TodoActions
) => {
    switch (action.type) {
        case TodoActions.Init: {
            const {todos} = action;

            const todoObject = todos.reduce((acc,todo) => {}, {
                return {...acc, [todo.id]: todo};
            });

            return {
                ...state,
                todos: todoObject,
            };
        }
        case TodoActions.AddTodo: {
            const {todos} = state;
            const {todo} = action;

            return {
                ...state,
                todos: {...todos, [todo.id]: todo},
            };
        }
        case TodoActions.UpdateDescription: {
            const {todos} = state;
            const {todoId, description} = action;

            return {
                ...state,
                todos: {...todos, [todoId]: {...todos[todoId], description}},
            };
        }
        case TodoActions.DeleteTodo: {
            const {todos} = state;
            const {todoId} = action;

            const filteredTodos = todos.filter(todo => todo.id !== todoId);

            return {
                ...state,
                todos: filteredTodos,
            };
        }
        case TodoActions.MarkAsDone: {
            const {todos} = state;
            const {todoId} = action;

            return {
                ...state,
                todos: {...todos, [todoId]: {...todos[todoId], done: true}},
            };
        }
        default: {
            return state;
        }
    }
};`}</Codeblock>
                <p>
                    Now this may seem like a lot of types for not very much code, but this allows the reducer to
                    automatically let us know what is in the action at each stage of the switch. The union of different
                    types with <Highlight>|</Highlight> in <Highlight>TodoActions</Highlight> will allows use to use the
                    feature of typescript{' '}
                    <a href="https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions">
                        Discriminating Unions
                    </a>
                    By using a common key
                    <Highlight>type</Highlight> and having each <Highlight>type</Highlight> be something different for
                    each Type then typescript will infer the right object at each stage of the switch. This will also
                    help enforce typing for actions when we use the dispatcher(to be explained in a bit).
                </p>
                <Codeblock>{`type TodoActions = InitTodosAction | AddTodoAction | UpdateDescriptionAction | DeleteAction | MarkAsDoneAction;`}</Codeblock>
                <p>How to call the reducer in your code</p>
                <Codeblock>{`const [todos, todoDispatcher] = useReducer(todoReducer)`}</Codeblock>
                <p>What is dispatcher</p>
                <p>Calling the dispatcher</p>
                <p>Init and useEffect</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useEffect</h3>
                <p>Using useEffect with fetch</p>
                <p>Makeing changes based on chaging props or state</p>
                <p>What happens if a prop changes when you weren't expecting to</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useContext</h3>
                <p>User data and useContext</p>
                <p>Shared data and useContext. See tags and notifications</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useRef</h3>
                <p>some usecase here. I've seen it around but haven't had to use it yet</p>
                <p>TypeScript fun with useRef</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useMemo</h3>
                <p>Use case herey herey</p>
                <p>footnote with link to react docs</p>
            </Spacing>
        </React.Fragment>
    );
};

export {HooksInPractice};
