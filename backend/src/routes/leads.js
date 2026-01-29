import { Router } from "express";
import { query } from "../db.js";
import { requiredFields, sanitizeLead } from "../utils/validation.js";

const router = Router();

router.get("/", async (req, res) => {
  const { q, status } = req.query;
  const filters = [];
  const params = [];

  if (q) {
    filters.push("(nome LIKE ? OR telefone LIKE ?)");
    params.push(`%${q}%`, `%${q}%`);
  }

  if (status) {
    filters.push("status = ?");
    params.push(status);
  }

  filters.push("deleted_at IS NULL");

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const leads = await query(
    `SELECT id, nome, telefone, origem, status, score_ia, urgencia, observacoes, created_at, updated_at
     FROM leads
     ${where}
     ORDER BY created_at DESC`,
    params
  );

  res.json({ data: leads });
});

router.post("/", async (req, res) => {
  const validation = requiredFields(req.body, ["nome", "telefone", "origem"]);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.error });
  }

  const lead = sanitizeLead(req.body);
  const result = await query(
    `INSERT INTO leads (nome, telefone, origem, status, score_ia, urgencia, observacoes)
     VALUES (?, ?, ?, ?, ?, ?, ?)` ,
    [lead.nome, lead.telefone, lead.origem, lead.status, lead.score_ia, lead.urgencia, lead.observacoes]
  );

  const [created] = await query(
    "SELECT id, nome, telefone, origem, status, score_ia, urgencia, observacoes, created_at, updated_at FROM leads WHERE id = ?",
    [result.insertId]
  );

  res.status(201).json({ data: created });
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const lead = sanitizeLead(req.body);

  await query(
    `UPDATE leads
     SET nome = ?, telefone = ?, origem = ?, status = ?, score_ia = ?, urgencia = ?, observacoes = ?, updated_at = NOW()
     WHERE id = ? AND deleted_at IS NULL`,
    [
      lead.nome,
      lead.telefone,
      lead.origem,
      lead.status,
      lead.score_ia,
      lead.urgencia,
      lead.observacoes,
      id
    ]
  );

  const [updated] = await query(
    "SELECT id, nome, telefone, origem, status, score_ia, urgencia, observacoes, created_at, updated_at FROM leads WHERE id = ?",
    [id]
  );

  res.json({ data: updated });
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  await query(
    "UPDATE leads SET deleted_at = NOW(), updated_at = NOW() WHERE id = ? AND deleted_at IS NULL",
    [id]
  );

  res.status(204).send();
});

export default router;
