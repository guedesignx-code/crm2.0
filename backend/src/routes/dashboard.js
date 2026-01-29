import { Router } from "express";
import { query } from "../db.js";

const router = Router();

router.get("/", async (_req, res) => {
  const [totals] = await query(
    `SELECT
      COUNT(*) AS total_leads,
      SUM(CASE WHEN DATE(created_at) = CURDATE() THEN 1 ELSE 0 END) AS novos_hoje,
      SUM(CASE WHEN status = 'em_conversa' THEN 1 ELSE 0 END) AS em_conversa,
      SUM(CASE WHEN status = 'pendente' THEN 1 ELSE 0 END) AS pendentes,
      SUM(CASE WHEN status = 'agendado' THEN 1 ELSE 0 END) AS agendados,
      SUM(CASE WHEN status = 'operado' THEN 1 ELSE 0 END) AS operados,
      SUM(COALESCE(valor_funil, 0)) AS valor_total_funil
    FROM leads
    WHERE deleted_at IS NULL`
  );

  const funil = await query(
    `SELECT status, COUNT(*) AS total
     FROM leads
     WHERE deleted_at IS NULL
     GROUP BY status
     ORDER BY total DESC`
  );

  const origens = await query(
    `SELECT origem, COUNT(*) AS total
     FROM leads
     WHERE deleted_at IS NULL
     GROUP BY origem
     ORDER BY total DESC`
  );

  const atividades = await query(
    `SELECT id, lead_id, tipo, descricao, created_at
     FROM lead_activities
     ORDER BY created_at DESC
     LIMIT 10`
  );

  res.json({
    metrics: totals,
    funil,
    origens,
    atividades
  });
});

export default router;
