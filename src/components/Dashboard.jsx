import React, { useContext } from 'react';
import TransactionContext from '../context/TransactionContext';

const Dashboard = () => {
  const { transactions } = useContext(TransactionContext);

  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((p, c) => p + c.amount, 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((p, c) => p + c.amount, 0);

  const balance = transactions.reduce((p, c) => p + c.amount, 0);

  return (
    <>
      <div className='grid grid-column-1 md:grid-cols-3 gap-4 mt-4 p-6'>
        <div className="bg-green-500 p-4 rounded-md">
          <h2 className='my-2 text-white font-semibold text-2xl'>Total Income</h2>
          <h1 className='my-2 text-white font-semibold text-xl'>{income}</h1>
        </div>
        <div className="bg-red-500 p-4 rounded-md">
          <h2 className='my-2 text-white font-semibold text-2xl'>Total Expense</h2>
          <h1 className='my-2 text-white font-semibold text-xl'>{Math.abs(expense)}</h1>
        </div>
        <div className="bg-yellow-500 p-4 rounded-md">
          <h2 className='my-2 text-white font-semibold text-2xl'>Total Balance</h2>
          <h1 className='my-2 text-white font-semibold text-xl'>{balance}</h1>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
