import React, { useContext } from 'react';
import TransactionContext from '../context/TransactionContext';

const ListItem = ({ transaction }) => {
  const { dispatch } = useContext(TransactionContext);

  return (
    <li className="border border-gray-200 p-4 rounded-md relative">
      <p className="text-sm text-gray-400 my-2">{transaction.date}</p>
      <h2 className="font-semibold text-lg my-1">{transaction.text}</h2>
      <h1 className="font-bold text-2xl">{transaction.amount}</h1>

      <span className="absolute bottom-2 right-2">
        <button
          onClick={() => dispatch({ type: "EDIT_TRANSACTION", payload: transaction })}
          className="bg-yellow-500 mx-1 py-2 px-4 rounded-md text-white text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => dispatch({ type: "REMOVE_TRANSACTION", payload: transaction.id })}
          className="bg-red-500 mx-1 py-2 px-4 rounded-md text-white text-sm"
        >
          Delete
        </button>
      </span>
    </li>
  );
};

export default ListItem;
