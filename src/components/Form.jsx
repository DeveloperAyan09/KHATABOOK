import React, { useContext, useState, useEffect } from 'react';
import TransactionContext from '../context/TransactionContext';

const Form = () => {
  const { dispatch, edit } = useContext(TransactionContext);

  const [amount, setAmount] = useState("");
  const [text, setText] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (edit.isEdit) {
      setAmount(edit.transaction.amount || "");
      setText(edit.transaction.text || "");
      setDate(edit.transaction.date || "");
    }
  }, [edit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!edit.isEdit) {
      dispatch({
        type: "SAVE_TRANSACTION",
        payload: { id: crypto.randomUUID(), text, amount: parseInt(amount), date }
      });
    } else {
      dispatch({
        type: "UPDATE_TRANSACTION",
        payload: { id: edit.transaction.id, text, amount: parseInt(amount), date }
      });
    }
    setText("");
    setAmount("");
    setDate("");
  };

  return (
    <div className='my-4 p-12'>
      <form onSubmit={handleSubmit}>
        <h1 className='my-2 text-bold text-gray-500 font-semibold'>Enter Your Transaction</h1>
        <input
          className='border border-gray-400 w-full my-1 p-2 rounded-sm placeholder:text-sm'
          type="number"
          placeholder='Enter Amount'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          className='border border-gray-400 w-full my-1 p-2 rounded-sm placeholder:text-sm'
          type="text"
          placeholder='Enter Transaction'
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          className='border border-gray-400 w-full my-1 p-2 rounded-sm placeholder:text-sm'
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button className='bg-emerald-500 w-full py-2 text-white font-bold hover:bg-emerald-600 cursor-pointer'>
          Save Transaction
        </button>
      </form>
    </div>
  );
};

export default Form;
