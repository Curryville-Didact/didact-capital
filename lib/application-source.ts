type AirtableTable = {
  name?: string;
  fields?: Array<{ name?: string }>;
};

type AirtableRecord = {
  fields?: { Source?: unknown };
};

function formulaString(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

async function applicationsTableHasSource(apiKey: string, baseId: string, tableName: string) {
  const response = await fetch(`https://api.airtable.com/v0/meta/bases/${encodeURIComponent(baseId)}/tables`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!response.ok) return false;

  const data = (await response.json()) as { tables?: AirtableTable[] };
  const table = data.tables?.find((item) => item.name === tableName);
  return Boolean(table?.fields?.some((field) => field.name === "Source"));
}

async function latestLeadSource(apiKey: string, baseId: string, tableName: string, email: string) {
  const params = new URLSearchParams();
  params.set("filterByFormula", `LOWER({Email})=LOWER("${formulaString(email)}")`);
  params.set("maxRecords", "1");
  params.set("sort[0][field]", "Submitted At");
  params.set("sort[0][direction]", "desc");
  params.append("fields[]", "Source");

  const response = await fetch(
    `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableName)}?${params}`,
    { headers: { Authorization: `Bearer ${apiKey}` } },
  );
  if (!response.ok) return undefined;

  const data = (await response.json()) as { records?: AirtableRecord[] };
  const source = data.records?.[0]?.fields?.Source;
  return typeof source === "string" && source.trim() ? source.trim() : undefined;
}

export async function sourceForApplicationRecord(
  apiKey: string,
  baseId: string,
  applicationsTable: string,
  email: string,
) {
  try {
    const leadsTable = process.env.AIRTABLE_TABLE_NAME?.trim();
    if (!leadsTable) return undefined;
    if (!(await applicationsTableHasSource(apiKey, baseId, applicationsTable))) return undefined;

    const carried = await latestLeadSource(apiKey, baseId, leadsTable, email);
    return carried ?? "Apply form";
  } catch {
    return undefined;
  }
}
