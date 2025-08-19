import { createContext, useReducer } from "react";

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const initialState = {
    transactions: [],
    edit: { transaction: {}, isEdit: false }
  };

  const TransactionReducer = (state, action) => {
    if (action.type === "SAVE_TRANSACTION") {
      return { ...state, transactions: [action.payload, ...state.transactions] };
    } else if (action.type === "REMOVE_TRANSACTION") {
      return { ...state, transactions: state.transactions.filter(item => item.id !== action.payload) };
    } else if (action.type === "EDIT_TRANSACTION") {
      return { ...state, edit: { transaction: action.payload, isEdit: true } };
    } else if (action.type === "UPDATE_TRANSACTION") {
      return {
        ...state,
        transactions: state.transactions.map(item => item.id === action.payload.id ? action.payload : item),
        edit: { transaction: {}, isEdit: false }
      };
    }
    return state;
  };

  const [state, dispatch] = useReducer(TransactionReducer, initialState);

  return (
    <TransactionContext.Provider value={{ ...state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionContext;
