// Reducers for todos and comments (SSR-safe for Next.js)
const ADD_TODO = 'ADD_TODO';
const TOGGLE_TODO = 'TOGGLE_TODO';
const DELETE_TODO = 'DELETE_TODO';
const EDIT_TODO = 'EDIT_TODO';
const HYDRATE_TODOS = 'HYDRATE_TODOS';

const ADD_COMMENT = 'ADD_COMMENT';
const TOGGLE_COMMENT = 'TOGGLE_COMMENT';
const DELETE_COMMENT = 'DELETE_COMMENT';
const EDIT_COMMENT = 'EDIT_COMMENT';
const HYDRATE_COMMENTS = 'HYDRATE_COMMENTS';

const readStorage = (key) => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeStorage = (key, value) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
};

const initialState = {
  todos: [],
};

const initialStateComment = {
  comments: [],
};

function todoReducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE_TODOS:
      return { ...state, todos: action.payload };

    case ADD_TODO: {
      const newTodosAdd = [
        ...state.todos,
        { id: Date.now(), text: action.payload, completed: false },
      ];
      writeStorage('todos', newTodosAdd);
      return { ...state, todos: newTodosAdd };
    }

    case TOGGLE_TODO: {
      const newTodosToggle = state.todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
      writeStorage('todos', newTodosToggle);
      return { ...state, todos: newTodosToggle };
    }

    case DELETE_TODO: {
      const newTodosDelete = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
      writeStorage('todos', newTodosDelete);
      return { ...state, todos: newTodosDelete };
    }

    case EDIT_TODO: {
      const updatedTodos = state.todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.newText }
          : todo
      );
      writeStorage('todos', updatedTodos);
      return { ...state, todos: updatedTodos };
    }

    default:
      return state;
  }
}

function commentReducer(state = initialStateComment, action) {
  switch (action.type) {
    case HYDRATE_COMMENTS:
      return { ...state, comments: action.payload };

    case ADD_COMMENT: {
      const newCommentAdd = [
        ...state.comments,
        { id: Date.now(), text: action.payload, completed: false },
      ];
      writeStorage('comments', newCommentAdd);
      return { ...state, comments: newCommentAdd };
    }

    case TOGGLE_COMMENT: {
      const newCommentToggle = state.comments.map((comment) =>
        comment.id === action.payload
          ? { ...comment, completed: !comment.completed }
          : comment
      );
      writeStorage('comments', newCommentToggle);
      return { ...state, comments: newCommentToggle };
    }

    case DELETE_COMMENT: {
      const newCommentDelete = state.comments.filter(
        (comment) => comment.id !== action.payload
      );
      writeStorage('comments', newCommentDelete);
      return { ...state, comments: newCommentDelete };
    }

    case EDIT_COMMENT: {
      const updatedComment = state.comments.map((comment) =>
        comment.id === action.payload.id
          ? { ...comment, text: action.payload.newComment }
          : comment
      );
      writeStorage('comments', updatedComment);
      return { ...state, comments: updatedComment };
    }

    default:
      return state;
  }
}

export { todoReducer, commentReducer, readStorage };

export const hydrateTodos = () => ({
  type: HYDRATE_TODOS,
  payload: readStorage('todos'),
});
export const addTodo = (text) => ({ type: ADD_TODO, payload: text });
export const editTodo = (id, newText) => ({
  type: EDIT_TODO,
  payload: { id, newText },
});
export const toggleTodo = (id) => ({ type: TOGGLE_TODO, payload: id });
export const deleteTodo = (id) => ({ type: DELETE_TODO, payload: id });

export const hydrateComments = () => ({
  type: HYDRATE_COMMENTS,
  payload: readStorage('comments'),
});
export const addComment = (text) => ({ type: ADD_COMMENT, payload: text });
export const editComment = (id, newComment) => ({
  type: EDIT_COMMENT,
  payload: { id, newComment },
});
export const toggleComment = (id) => ({ type: TOGGLE_COMMENT, payload: id });
export const deleteComment = (id) => ({ type: DELETE_COMMENT, payload: id });
