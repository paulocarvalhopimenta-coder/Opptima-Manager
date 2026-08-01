import { getDatabase } from '../db/init.js';

export function createTransaction(req, res) {
  try {
    const { date, category, type, amount, description } = req.body;

    if (!date || !category || !type || !amount) {
      return res.status(400).json({ error: 'Campos obrigatórios faltando' });
    }

    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO transactions (date, category, type, amount, description, status)
      VALUES (?, ?, ?, ?, ?, 'pendente')
    `);

    const result = stmt.run(date, category, type, amount, description || null);

    res.status(201).json({
      success: true,
      id: result.lastInsertRowid,
      message: 'Transação criada com sucesso'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function getTransactions(req, res) {
  try {
    const { category, type, startDate, endDate } = req.query;
    const db = getDatabase();

    let query = 'SELECT * FROM transactions WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (type) {
      query += ' AND type = ?';
      params.push(type);
    }
    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }
    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }

    query += ' ORDER BY date DESC';

    const stmt = db.prepare(query);
    const transactions = stmt.all(...params);

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function getTransactionById(req, res) {
  try {
    const { id } = req.params;
    const db = getDatabase();

    const stmt = db.prepare('SELECT * FROM transactions WHERE id = ?');
    const transaction = stmt.get(id);

    if (!transaction) {
      return res.status(404).json({ error: 'Transação não encontrada' });
    }

    res.json(transaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function updateTransaction(req, res) {
  try {
    const { id } = req.params;
    const { date, category, type, amount, description, status } = req.body;

    const db = getDatabase();
    const stmt = db.prepare(`
      UPDATE transactions
      SET date = ?, category = ?, type = ?, amount = ?, description = ?, status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    const result = stmt.run(date, category, type, amount, description || null, status || 'pendente', id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Transação não encontrada' });
    }

    res.json({ success: true, message: 'Transação atualizada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function deleteTransaction(req, res) {
  try {
    const { id } = req.params;
    const db = getDatabase();

    const stmt = db.prepare('DELETE FROM transactions WHERE id = ?');
    const result = stmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Transação não encontrada' });
    }

    res.json({ success: true, message: 'Transação deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function getSummary(req, res) {
  try {
    const { startDate, endDate } = req.query;
    const db = getDatabase();

    let query = `
      SELECT
        type,
        SUM(amount) as total,
        COUNT(*) as count
      FROM transactions
      WHERE 1=1
    `;
    const params = [];

    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }
    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }

    query += ' GROUP BY type';

    const stmt = db.prepare(query);
    const summary = stmt.all(...params);

    let totalReceita = 0;
    let totalDespesa = 0;

    summary.forEach(item => {
      if (item.type === 'receita') totalReceita = item.total;
      if (item.type === 'despesa') totalDespesa = item.total;
    });

    res.json({
      receita: totalReceita,
      despesa: totalDespesa,
      saldo: totalReceita - totalDespesa,
      detalhes: summary
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
