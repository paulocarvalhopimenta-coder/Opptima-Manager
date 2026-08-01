import { useState, useEffect, useCallback } from 'react';

const API_URL = 'http://localhost:3001/api';

export function useTransactions(filters = {}) {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const queryParams = new URLSearchParams(filters);
      const response = await fetch(
        `${API_URL}/transactions?${queryParams.toString()}`
      );

      if (!response.ok) throw new Error('Erro ao buscar transações');

      const data = await response.json();
      setTransactions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchSummary = useCallback(async () => {
    try {
      const queryParams = new URLSearchParams(filters);
      const response = await fetch(
        `${API_URL}/transactions/summary?${queryParams.toString()}`
      );

      if (!response.ok) throw new Error('Erro ao buscar resumo');

      const data = await response.json();
      setSummary(data);
    } catch (err) {
      console.error(err);
    }
  }, [filters]);

  useEffect(() => {
    fetchTransactions();
    fetchSummary();
  }, [fetchTransactions, fetchSummary]);

  const addTransaction = async (transaction) => {
    try {
      const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      });

      if (!response.ok) throw new Error('Erro ao criar transação');

      const result = await response.json();
      setTransactions([result, ...transactions]);
      fetchSummary();
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Erro ao deletar transação');

      setTransactions(transactions.filter(t => t.id !== id));
      fetchSummary();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateTransaction = async (id, updates) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (!response.ok) throw new Error('Erro ao atualizar transação');

      const updatedTransaction = transactions.map(t =>
        t.id === id ? { ...t, ...updates } : t
      );
      setTransactions(updatedTransaction);
      fetchSummary();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    transactions,
    summary,
    loading,
    error,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    refetch: fetchTransactions
  };
}
