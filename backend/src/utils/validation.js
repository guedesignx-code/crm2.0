export const requiredFields = (body, fields) => {
  const missing = fields.filter((field) => !body?.[field]);
  if (missing.length) {
    return {
      ok: false,
      error: `Campos obrigatórios ausentes: ${missing.join(", ")}`
    };
  }
  return { ok: true };
};

export const sanitizeLead = (body) => ({
  nome: body.nome?.trim(),
  telefone: body.telefone?.trim(),
  origem: body.origem?.trim(),
  status: body.status?.trim() || "novo",
  score_ia: body.score_ia ?? 0,
  urgencia: body.urgencia?.trim() || "baixa",
  observacoes: body.observacoes?.trim() || null
});
